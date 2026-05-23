#!/usr/bin/env python3

import argparse
import json
import time
from pathlib import Path

import joblib
import numpy as np
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.neural_network import MLPClassifier
from tensorflow import keras

from fashion_common import LABELS, normalize_images


def build_cnn() -> keras.Model:
    model = keras.Sequential(
        [
            keras.layers.Input(shape=(28, 28, 1)),
            keras.layers.Conv2D(32, (3, 3), activation="relu", padding="same"),
            keras.layers.MaxPooling2D((2, 2)),
            keras.layers.Conv2D(64, (3, 3), activation="relu", padding="same"),
            keras.layers.MaxPooling2D((2, 2)),
            keras.layers.Flatten(),
            keras.layers.Dense(128, activation="relu"),
            keras.layers.Dense(10, activation="softmax"),
        ]
    )

    model.compile(
        optimizer="adam",
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    return model


def load_dataset():
    (x_train, y_train), (x_test, y_test) = keras.datasets.fashion_mnist.load_data()
    x_train = normalize_images(x_train)
    x_test = normalize_images(x_test)
    x_train = x_train[..., None]
    x_test = x_test[..., None]
    return x_train, y_train, x_test, y_test


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--artifact-dir", required=True)
    parser.add_argument("--epochs", type=int, default=6)
    args = parser.parse_args()

    artifact_dir = Path(args.artifact_dir)
    artifact_dir.mkdir(parents=True, exist_ok=True)

    np.random.seed(42)

    start_time = time.perf_counter()
    x_train, y_train, x_test, y_test = load_dataset()

    x_train_flat = x_train.reshape(len(x_train), -1)
    x_test_flat = x_test.reshape(len(x_test), -1)

    ann_model = MLPClassifier(
        hidden_layer_sizes=(512, 256),
        activation="relu",
        solver="adam",
        learning_rate_init=0.001,
        max_iter=30,
        early_stopping=True,
        random_state=42,
    )
    ann_model.fit(x_train_flat, y_train)
    ann_pred = ann_model.predict(x_test_flat)
    ann_accuracy = float(accuracy_score(y_test, ann_pred))
    ann_confusion = confusion_matrix(y_test, ann_pred, labels=list(range(10))).tolist()

    cnn_model = build_cnn()
    cnn_model.fit(
        x_train,
        y_train,
        validation_split=0.1,
        epochs=max(1, args.epochs),
        batch_size=128,
        verbose=0,
    )
    cnn_loss, cnn_accuracy = cnn_model.evaluate(x_test, y_test, verbose=0)
    cnn_pred = np.argmax(cnn_model.predict(x_test, verbose=0), axis=1)
    cnn_confusion = confusion_matrix(y_test, cnn_pred, labels=list(range(10))).tolist()

    joblib.dump(ann_model, artifact_dir / "ann_model.joblib")
    cnn_model.save(artifact_dir / "cnn_model.keras")

    metrics = {
        "dataset": {
            "source": "TensorFlow Fashion-MNIST",
            "train_samples": int(len(y_train)),
            "test_samples": int(len(y_test)),
            "class_names": LABELS,
        },
        "models": {
            "ann": {
                "test_accuracy": round(ann_accuracy, 4),
                "test_loss": 0.0,
                "confusion_matrix": ann_confusion,
            },
            "cnn": {
                "test_accuracy": round(float(cnn_accuracy), 4),
                "test_loss": round(float(cnn_loss), 4),
                "confusion_matrix": cnn_confusion,
            },
        },
        "last_trained": time.strftime("%Y-%m-%d %H:%M:%S UTC", time.gmtime()),
    }

    (artifact_dir / "metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    (artifact_dir / "status.json").write_text(
        json.dumps(
            {
                "status": "ready",
                "artifact_dir": str(artifact_dir),
                "last_trained": metrics["last_trained"],
            },
            indent=2,
        ),
        encoding="utf-8",
    )

    elapsed = round(time.perf_counter() - start_time, 2)
    print(
        json.dumps(
            {
                "success": True,
                "metrics": metrics,
                "elapsed_seconds": elapsed,
            }
        )
    )


if __name__ == "__main__":
    main()

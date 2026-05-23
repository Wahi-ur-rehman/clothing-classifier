#!/usr/bin/env python3

import argparse
import json
from pathlib import Path

import joblib
import numpy as np
from tensorflow import keras

from fashion_common import LABELS, prepare_prediction_image


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--artifact-dir", required=True)
    parser.add_argument("--image-path", required=True)
    parser.add_argument("--model", choices=["ann", "cnn"], required=True)
    args = parser.parse_args()

    artifact_dir = Path(args.artifact_dir)
    image_array = prepare_prediction_image(Path(args.image_path))

    if args.model == "ann":
        ann_model = joblib.load(artifact_dir / "ann_model.joblib")
        input_vector = image_array.reshape(1, -1)
        probabilities = ann_model.predict_proba(input_vector)[0]
    else:
        cnn_model = keras.models.load_model(artifact_dir / "cnn_model.keras")
        probabilities = cnn_model.predict(image_array[np.newaxis, ...], verbose=0)[0]

    predicted_index = int(np.argmax(probabilities))
    top_indices = np.argsort(probabilities)[::-1][:3]
    top_classes = [
        {
            "label": LABELS[int(index)],
            "confidence": round(float(probabilities[int(index)]), 4),
        }
        for index in top_indices
    ]

    print(
        json.dumps(
            {
                "success": True,
                "model": args.model,
                "predicted_label": LABELS[predicted_index],
                "confidence": round(float(probabilities[predicted_index]), 4),
                "top_classes": top_classes,
            }
        )
    )


if __name__ == "__main__":
    main()

from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

LABELS = [
    "T-shirt/top",
    "Trouser",
    "Pullover",
    "Dress",
    "Coat",
    "Sandal",
    "Shirt",
    "Sneaker",
    "Bag",
    "Ankle boot",
]


def normalize_images(images: np.ndarray) -> np.ndarray:
    return images.astype("float32") / 255.0


def prepare_prediction_image(image_path: Path) -> np.ndarray:
    with Image.open(image_path) as image:
        grayscale = image.convert("L")
        grayscale = ImageOps.fit(grayscale, (28, 28), method=Image.Resampling.LANCZOS)
        array = np.asarray(grayscale, dtype="float32") / 255.0
        array = 1.0 - array
    return array[..., None]

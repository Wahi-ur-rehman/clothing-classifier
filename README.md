# MNEMO Clothing Classifier

A small React + Express + Python app that lets a user upload an image and instantly get a clothing category prediction.

## What it does
- Accepts JPG, PNG, WEBP, grayscale, black-and-white, and RGB images.
- Converts the image to the format expected by the trained model.
- Predicts the clothing class using the trained CNN pipeline.
- Shows the predicted category, confidence, and top matching classes in a clean frontend.

## Project structure
- `src/App.tsx` — simplified single-purpose frontend
- `server.ts` — Express backend that exposes `/api/predict`
- `scripts/predict_fashion_pipeline.py` — Python prediction entrypoint
- `scripts/fashion_common.py` — shared image preprocessing helpers
- `requirements.txt` — Python dependencies
- `package.json` — Node scripts and dependencies

## Local setup
1. Install Node dependencies:
   ```bash
   npm install
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open the app in your browser:
   ```text
   http://localhost:3000
   ```

## Notes
- The app uses the trained artifacts already present in `artifacts/`.
- Uploaded files are handled temporarily in `uploads/` and cleaned up after prediction.
- If you want a production build, run:
   ```bash
   npm run build
   npm run start
   ```


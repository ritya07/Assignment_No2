# Smart Table Parser (OpenCV.js + Tesseract.js) - Final Build
This project performs table detection from invoices/receipts using OpenCV.js (table line detection and cell cropping) and OCR from Tesseract.js.
## Run
1. Extract ZIP
2. npm install
3. npm run dev
4. Open http://localhost:5173
## How it works
- OpenCV detects vertical/horizontal lines, clusters cell bounding boxes, crops each cell, OCRs each cell, and reconstructs table
- If OpenCV isn't available, it falls back to a simple text-based splitter
## Notes
- OCR accuracy depends on image quality; use horizontal, high-contrast images
- The parser attempts to auto-detect headers and columns; you can inspect results and rename columns manually if needed in UI (future)

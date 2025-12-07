import Tesseract from "tesseract.js";
import ImageProcessor from "./imageProcessor";
import BillParser from "./billParser"; // Import the new BillParser
import { BillDetails, BillItem } from "../types"; // Assuming you'll define these types

const TableParser = {
  async parseTableFromImage(file: File): Promise<BillDetails> { // Update return type
    const blob = await ImageProcessor.preprocessFile(file, 2000);
    const bitmap = await createImageBitmap(blob as Blob);

    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(bitmap, 0, 0);

    // @ts-ignore
    const cv = (window as any).cv;

    // If OpenCV is not ready → fallback parsing
    if (!cv || !cv.Mat) {
      const text = await this.ocrFromCanvas(canvas);
      return BillParser.parseBill(text); // Use BillParser for fallback
    }

    // --- OpenCV preprocessing ---
    const src = cv.imread(canvas);
    let gray = new cv.Mat();
    cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY, 0);

    cv.adaptiveThreshold(
      gray,
      gray,
      255,
      cv.ADAPTIVE_THRESH_GAUSSIAN_C,
      cv.THRESH_BINARY,
      15,
      9
    );

    cv.bitwise_not(gray, gray);

    let vertical = gray.clone();
    let horizontal = gray.clone();

    const rows = vertical.rows;
    const cols = vertical.cols;

    let vertical_size = Math.max(10, Math.floor(rows / 100));
    let horizontal_size = Math.max(10, Math.floor(cols / 100));

    let verticalStructure = cv.getStructuringElement(
      cv.MORPH_RECT,
      new cv.Size(1, vertical_size)
    );
    let horizontalStructure = cv.getStructuringElement(
      cv.MORPH_RECT,
      new cv.Size(horizontal_size, 1)
    );

    cv.erode(vertical, vertical, verticalStructure);
    cv.dilate(vertical, vertical, verticalStructure);

    cv.erode(horizontal, horizontal, horizontalStructure);
    cv.dilate(horizontal, horizontal, horizontalStructure);

    let mask = new cv.Mat();
    cv.addWeighted(vertical, 0.5, horizontal, 0.5, 0.0, mask);

    let contours = new cv.MatVector();
    let hierarchy = new cv.Mat();
    cv.findContours(
      mask,
      contours,
      hierarchy,
      cv.RETR_CCOMP,
      cv.CHAIN_APPROX_SIMPLE
    );

    const boxes: any[] = [];

    for (let i = 0; i < contours.size(); i++) {
      const cnt = contours.get(i);
      const rect = cv.boundingRect(cnt);

      if (rect.width > 20 && rect.height > 15) boxes.push(rect);

      cnt.delete();
    }

    contours.delete();
    hierarchy.delete();

    if (boxes.length === 0) {
      const text = await this.ocrFromCanvas(canvas);
      return BillParser.parseBill(text); // Use BillParser if no boxes are found
    }

    // Sort & cluster into rows
    boxes.sort((a, b) => a.y - b.y || a.x - b.x);

    const rowsArr: any[] = [];
    let currentRow = [boxes[0]];

    for (let i = 1; i < boxes.length; i++) {
      const b = boxes[i];
      const prev = boxes[i - 1];

      if (Math.abs(b.y - prev.y) < Math.max(10, prev.height / 2))
        currentRow.push(b);
      else {
        rowsArr.push(currentRow);
        currentRow = [b];
      }
    }

    if (currentRow.length) rowsArr.push(currentRow);

    rowsArr.forEach((r) => r.sort((a: any, b: any) => a.x - b.x));

    // OCR each cell
    const tableRows: any[] = [];

    for (const r of rowsArr) {
      const rowTexts: any[] = [];

      for (const cell of r) {
        const roi = src.roi(cell);

        const tmpCanvas = document.createElement("canvas");
        tmpCanvas.width = roi.cols;
        tmpCanvas.height = roi.rows;

        cv.imshow(tmpCanvas, roi);
        roi.delete();

        const text = await this.ocrFromCanvas(tmpCanvas);

        rowTexts.push(text.replace(/\s+/g, " ").trim());
      }

      tableRows.push(rowTexts);
    }

    src.delete();
    gray.delete();
    vertical.delete();
    horizontal.delete();
    mask.delete();

    // This part needs to be updated to use BillParser for structured data
    const fullText = tableRows.flat().join(" "); // Combine all OCR text for BillParser
    return BillParser.parseBill(fullText);
  },

  async ocrFromCanvas(canvas: HTMLCanvasElement) {
    const url = canvas.toDataURL("image/png");

    const worker = await Tesseract.createWorker();
    await worker.load();
    await worker.loadLanguage("eng");
    await worker.initialize("eng");

    const { data } = await worker.recognize(url);

    await worker.terminate();

    return data.text || "";
  },

  // This function will no longer be used directly for parsing bills
  // It might be useful for other table-like structures, but not for bills anymore.
  simpleParseTextToTable(text: string) {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length === 0)
      return { headers: [], guessedHeaders: [], rows: [] };

    const split = (line: string) =>
      line
        .split(/\s{2,}|\t|\|/)
        .map((s) => s.trim())
        .filter(Boolean);

    const rows = lines.map((l) => split(l));

    const header =
      rows[0].length > 1 ? rows[0] : rows[0].map((_, i) => `Column ${i + 1}`);

    const guessed = header.map((h: string, i: number) =>
      /[A-Za-z]/.test(h) ? h : `Column ${i + 1}`
    );

    return {
      headers: header,
      guessedHeaders: guessed,
      rows: rows.slice(1),
    };
  },
};

export default TableParser;

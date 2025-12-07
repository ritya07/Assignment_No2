# Picture to Data: Smart Parser (Angular Application)

This is a single-page Angular application that allows users to upload an image containing tabular data, extract data (simulated with mock JSON), and display it in an interactive table. Users can also view detailed information about each product and download the data as a CSV.

## Table of Contents
- [Project Setup Instructions](#project-setup-instructions)
- [OCR / Mock Data Explanation](#ocr--mock-data-explanation)
- [Screenshots / Demo Video](#screenshots--demo-video)
- [List of Assumptions](#list-of-assumptions)

## Project Setup Instructions

To set up and run this project locally, follow these steps:

1.  **Navigate to the project directory:**

    ```bash
    cd angular-picture-to-data
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the application:**

    ```bash
    ng serve --open
    ```

    This will open the application in your browser, usually at `http://localhost:4200/`.

## OCR / Mock Data Explanation

For the data extraction from images, this application currently uses **mock JSON data**. The `OcrService` (`angular-picture-to-data/projects/smart-parser-app/src/app/services/ocr.ts`) simulates an OCR process by returning a predefined set of `Product` objects after a 2-second delay. This allows for testing the application's data flow and UI without requiring a live OCR API.

To integrate a real OCR API (like Tesseract.js), you would need to:
1.  Install the Tesseract.js library.
2.  Modify the `processImage` method in `OcrService` to use Tesseract.js to analyze the uploaded image and extract text.
3.  Parse the extracted text into the `Product` interface format.

## Screenshots / Demo Video

(To be added after deployment)

## List of Assumptions

*   The application focuses on parsing bill-like tabular data, assuming a consistent structure for items (Description, Quantity, Rate, Amount).
*   For simplicity, the OCR process is currently mocked using static JSON data.
*   Category information for products is also part of the mock data.
*   The application is designed as a Single Page Application (SPA), therefore Server-Side Rendering (SSR) and Static Site Generation (SSG) are not enabled.
*   Angular Material is used for UI components, ensuring a clean and consistent look and feel.
*   Routing is set up for a product list view (`/products`) and a product detail view (`/products/:id`).
*   Basic validation for image upload (checking if a file is selected) is implemented.

## Deployed Link (To be added after deployment)

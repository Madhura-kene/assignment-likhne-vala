# Handwriting Alignment Tool
 
A specialized web application designed for the precise alignment of digital text onto physical ruled assignment sheets. This tool provides advanced typography controls and ink simulation to bridge the gap between digital document preparation and traditional handwritten output.

## Core Features

- **Precision Layout Control:** Implements exact measurements (0.9cm line height, 21cm x 28.7cm page size) to ensure text aligns perfectly with standard physical assignment sheets.
- **Ink Simulation Engine:** Advanced text rendering that simulates various ink types (Gel, Ballpoint, Black) with adjustable "Ink Bleed" properties to replicate the appearance of manual handwriting on porous paper.
- **Handwriting Typography:** Integration of a diverse library of cursive and informal fonts, with support for custom user-uploaded handwriting fonts via .ttf and .otf formats.
- **Document Integration:** Built-in parser for .docx and .txt files, enabling direct import of assignment content from word processing software.
- **Automated Pagination:** Intelligent text splitting logic that automatically distributes content across multiple pages while maintaining fixed line alignments.
- **High-Fidelity PDF Export:** Direct-to-PDF generation for multi-page documents, ensuring consistent layout across different devices and printers.

## Technical Implementation

- **React + Vite:** Utilizes a modern, high-performance frontend framework for a responsive user interface.
- **Framer Motion:** Implements smooth transitions and glassmorphism design elements.
- **Mammoth.js:** Handles client-side processing of Microsoft Word (.docx) files.
- **Html2pdf.js:** Manages the conversion of HTML/CSS layouts into standardized PDF documents.

## Installation and Setup

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/Madhura-kene/assignment-likhne-vala.git
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    ```
3.  **Launch Development Server:**
    ```bash
    npm run dev
    ```

## Usage Instructions

1.  **Input Text:** Enter or upload the assignment content using the sidebar controls.
2.  **Adjust Alignment:** Use the **Vertical Offset** and **Word Spacing** sliders to align the text preview with the digital guide lines.
3.  **Configure Aesthetics:** Select an appropriate handwriting font and adjust the **Ink Color** and **Ink Bleed** to match your physical pen.
4.  **Export:** Select **Download PDF** to generate the final document for printing.

---

Designed for high-accuracy document alignment and handwriting simulation.

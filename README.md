# ✍️ Handwriting Assignment Tool

### *"Making your digital assignments look like they were hand-written at 3 AM."*

The **Handwriting Assignment Tool** is a high-fidelity web application designed to bridge the gap between digital typing and physical handwriting. It allows you to format and print text directly onto pre-lined assignment sheets with pixel-perfect alignment, realistic ink simulation, and multi-page support.

---

## ✨ Key Features

- **🎯 Precision Alignment:** Use exact CM measurements to align text to physical 0.9cm ruled lines.
- **🖋️ Ink Realism:** Choose from Blue Gel, Standard Ballpoint, or Black ink with adjustable **"Ink Bleed"** (cheap paper effect).
- **📝 Messy Handwriting Library:** Includes 12+ fonts ranging from "Perfect Cursive" to "Total Chaos."
- **📂 Document Support:** Upload `.docx` or `.txt` files directly to parse your assignments instantly.
- **📄 Multi-Page PDF:** Automatically paginates long text into 29-line segments and generates a high-quality PDF.
- **🎭 Custom Font Support:** Upload your own `.ttf` or `.otf` file to use your actual handwriting!

## 🚀 Getting Started

1.  **Clone the repo:**
    ```bash
    git clone [your-repo-url]
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the dev server:**
    ```bash
    npm run dev
    ```
4.  **Setup your layout:** Adjust the **Font Size**, **Vertical Offset**, and **Word Spacing** until the text sits perfectly on the guide lines.
5.  **Print or Download:** Hit "Download PDF" for a multi-page file or "Print" to send it straight to your assignment sheet!

## 🛠️ Built With

- **React + Vite** - Lightning fast UI
- **Framer Motion** - Smooth glassmorphism animations
- **Mammoth.js** - For document parsing
- **Html2pdf.js** - For high-fidelity PDF exports
- **Lucide React** - For clean iconography

---

*Made for students who value their time (and their pen ink).*

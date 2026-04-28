import { useState, useRef, useEffect, useCallback } from 'react';
import { Settings, Printer, Download, Trash2, AlignLeft, ZoomIn, SlidersHorizontal, Eye, Upload, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import mammoth from 'mammoth';
import html2pdf from 'html2pdf.js';
import './App.css';

function App() {
  const [text, setText] = useState('Paste your assignment text here...\n\nIt will automatically align to the pre-printed lines on your sheet. Adjust the font size and vertical offset to make it look perfectly handwritten!');
  const [font, setFont] = useState('Caveat');
  const [fontSize, setFontSize] = useState(20);
  const [offsetY, setOffsetY] = useState(0);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [wordSpacing, setWordSpacing] = useState(0);
  const [inkColor, setInkColor] = useState('#0020a3'); // Default: Trimax Blue
  const [inkBleed, setInkBleed] = useState(0.5); // Cheap paper effect
  const [showGuides, setShowGuides] = useState(true);
  const [customFonts, setCustomFonts] = useState([]);
  const [pages, setPages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const fileInputRef = useRef(null);
  const docInputRef = useRef(null);
  const measurerRef = useRef(null);

  const defaultFonts = [
    { name: 'Aguafina Script', label: 'Aguafina (Terrible Cursive)' },
    { name: 'Mrs Saint Delafield', label: 'Mrs Saint (Scratchy Cursive)' },
    { name: 'Qwigley', label: 'Qwigley (Messy Cursive)' },
    { name: 'Zeyada', label: 'Zeyada (Very Messy)' },
    { name: 'Cedarville Cursive', label: 'Cedarville (Messy Cursive)' },
    { name: 'Reenie Beanie', label: 'Reenie Beanie (Scratchy)' },
    { name: 'Caveat', label: 'Caveat (Neat)' },
    { name: 'Dancing Script', label: 'Dancing Script (Neat)' },
    { name: 'Indie Flower', label: 'Indie Flower' },
    { name: 'Patrick Hand', label: 'Patrick Hand' },
    { name: 'Permanent Marker', label: 'Permanent Marker' },
    { name: 'Kalam', label: 'Kalam' },
  ];

  const fonts = [...defaultFonts, ...customFonts];

  // Generate 29 lines for the visual guide
  const lines = Array.from({ length: 29 });

  // Pagination logic
  const paginate = useCallback(() => {
    if (!measurerRef.current) return;
    
    const measurer = measurerRef.current;
    // Split text into lines first, then words, to preserve layout intent
    const linesOfText = text.split('\n');
    const newPages = [];
    const maxLineHeight = 0.9 * 37.7952755906; // 0.9cm in pixels
    const maxHeight = 29 * maxLineHeight;

    let currentPageText = '';
    measurer.innerText = '';

    for (let i = 0; i < linesOfText.length; i++) {
      const line = linesOfText[i];
      const wordsInLine = line.split(/(\s+)/);
      
      for (let j = 0; j < wordsInLine.length; j++) {
        const word = wordsInLine[j];
        if (!word && j < wordsInLine.length - 1) continue;

        const testText = currentPageText + word;
        measurer.innerText = testText;

        if (measurer.offsetHeight > maxHeight && currentPageText !== '') {
          // This word made it overflow, so current page ends here
          newPages.push(currentPageText);
          currentPageText = word;
          measurer.innerText = word;
        } else {
          currentPageText = testText;
        }
      }

      // Add newline back if it's not the last line
      if (i < linesOfText.length - 1) {
        const testTextWithNewline = currentPageText + '\n';
        measurer.innerText = testTextWithNewline;
        
        if (measurer.offsetHeight > maxHeight) {
          newPages.push(currentPageText);
          currentPageText = '';
          measurer.innerText = '';
        } else {
          currentPageText = testTextWithNewline;
        }
      }
    }
    
    if (currentPageText) {
      newPages.push(currentPageText);
    }
    
    // Fallback to avoid empty state
    setPages(newPages.length > 0 ? newPages : [text || ' ']);
  }, [text, font, fontSize, letterSpacing, wordSpacing]);

  useEffect(() => {
    // Small delay to ensure styles are applied
    const timer = setTimeout(paginate, 100);
    return () => clearTimeout(timer);
  }, [paginate]);

  const handlePrint = () => {
    const previousGuideState = showGuides;
    setShowGuides(false);
    setTimeout(() => {
      window.print();
      setShowGuides(previousGuideState);
    }, 100);
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('print-area');
    const previousGuideState = showGuides;
    setShowGuides(false);
    setIsGenerating(true);

    const opt = {
      margin: 0,
      filename: 'assignment.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'cm', format: [21, 28.7], orientation: 'portrait' },
      pagebreak: { mode: 'css', after: '.page-wrapper' }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('PDF generation failed. Try using the Print button and "Save as PDF" instead.');
    } finally {
      setShowGuides(previousGuideState);
      setIsGenerating(false);
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the text?')) {
      setText('');
    }
  };

  const handleFontUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const fontUrl = URL.createObjectURL(file);
      const fontName = file.name.split('.')[0].replace(/[^a-zA-Z0-9]/g, '');
      const customFontName = `Custom_${fontName}_${Date.now()}`;
      
      const newFont = new FontFace(customFontName, `url(${fontUrl})`);
      const loadedFont = await newFont.load();
      document.fonts.add(loadedFont);
      
      setCustomFonts(prev => [...prev, { name: customFontName, label: `My Font (${file.name})` }]);
      setFont(customFontName);
    } catch (error) {
      console.error('Error loading font:', error);
      alert('Could not load this font file.');
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDocUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (event) => setText(event.target.result);
      reader.readAsText(file);
    } else if (file.name.endsWith('.docx')) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const arrayBuffer = event.target.result;
        const result = await mammoth.extractRawText({ arrayBuffer });
        setText(result.value);
      };
      reader.readAsArrayBuffer(file);
    } else {
      alert('Please upload a .txt or .docx file.');
    }
    if (docInputRef.current) docInputRef.current.value = '';
  };

  return (
    <div className="app-container">
      {/* Hidden measurer for pagination */}
      <div 
        ref={measurerRef}
        style={{
          position: 'absolute',
          visibility: 'hidden',
          width: '15.5cm',
          fontFamily: `"${font}", cursive, sans-serif`,
          fontSize: `${fontSize}px`,
          letterSpacing: `${letterSpacing}px`,
          wordSpacing: `${wordSpacing}px`,
          lineHeight: '0.9cm',
          whiteSpace: 'pre-wrap',
          wordWrap: 'break-word',
          pointerEvents: 'none'
        }}
      />

      {/* Controls Sidebar */}
      <motion.div 
        className="controls-sidebar glass-panel"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="header">
          <h1><Settings size={28} /> Scribe AI</h1>
          <p>Align your digital text to physical pages with absolute precision.</p>
        </div>

        {/* Content Section */}
        <div className="control-group">
          <label>
            <span><FileText size={14} /> Assignment Content</span>
            <button 
              className="btn-link" 
              onClick={() => docInputRef.current?.click()}
              style={{ fontSize: '0.7rem', color: 'var(--accent-1)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <Upload size={12} /> Import Doc
            </button>
          </label>
          <textarea 
            className="textarea-field" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your assignment here..."
          />
          <input 
            type="file" ref={docInputRef} style={{ display: 'none' }} 
            accept=".txt,.docx" onChange={handleDocUpload}
          />
        </div>

        {/* Typography Section */}
        <div className="control-group">
          <label><span><AlignLeft size={14} /> Handwriting Font</span></label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select 
              className="select-field" 
              value={font}
              onChange={(e) => setFont(e.target.value)}
              style={{ flex: 1 }}
            >
              {fonts.map(f => (
                <option key={f.name} value={f.name} style={{ fontFamily: f.name }}>
                  {f.label}
                </option>
              ))}
            </select>
            <button 
              className="btn btn-secondary" 
              style={{ padding: '0 0.75rem', borderRadius: '10px' }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={18} />
            </button>
            <input 
              type="file" ref={fileInputRef} style={{ display: 'none' }} 
              accept=".ttf,.otf,.woff,.woff2" onChange={handleFontUpload}
            />
          </div>
        </div>

        {/* Adjustments Section */}
        <div className="control-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <label><span><ZoomIn size={14} /> Font Size</span></label>
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{fontSize}px</span>
          </div>
          <input 
            type="range" className="slider" min="12" max="40" 
            value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))}
          />
        </div>

        <div className="control-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <label><span><SlidersHorizontal size={14} /> Vertical Offset</span></label>
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{offsetY}px</span>
          </div>
          <input 
            type="range" className="slider" min="-20" max="20" 
            value={offsetY} onChange={(e) => setOffsetY(parseInt(e.target.value))}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="control-group" style={{ border: 'none', padding: 0 }}>
            <label style={{ marginBottom: '8px' }}>Letter Spacing</label>
            <input 
              type="range" className="slider" min="-5" max="10" step="0.5"
              value={letterSpacing} onChange={(e) => setLetterSpacing(parseFloat(e.target.value))}
            />
          </div>
          <div className="control-group" style={{ border: 'none', padding: 0 }}>
            <label style={{ marginBottom: '8px' }}>Word Spacing</label>
            <input 
              type="range" className="slider" min="0" max="20" step="1"
              value={wordSpacing} onChange={(e) => setWordSpacing(parseInt(e.target.value))}
            />
          </div>
        </div>

        {/* Ink Section */}
        <div className="control-group">
          <label>Ink Profile & Bleed</label>
          <div style={{ display: 'flex', gap: '0.75rem', margin: '0.25rem 0' }}>
            {['#0020a3', '#1e3a8a', '#111111', '#333333'].map(c => (
              <div 
                key={c} onClick={() => setInkColor(c)}
                style={{
                  width: '28px', height: '28px', borderRadius: '8px', backgroundColor: c, cursor: 'pointer',
                  border: inkColor === c ? '2px solid #fff' : '1px solid rgba(255,255,255,0.1)',
                  boxShadow: inkColor === c ? `0 0 12px ${c}` : 'none',
                  transition: 'all 0.2s'
                }}
              />
            ))}
          </div>
          <input 
            type="range" className="slider" min="0" max="2" step="0.1"
            value={inkBleed} onChange={(e) => setInkBleed(parseFloat(e.target.value))}
          />
        </div>

        <div className="control-group" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', border: 'none' }}>
          <label style={{ margin: 0 }}><span><Eye size={14} /> Visualization Guides</span></label>
          <div 
            onClick={() => setShowGuides(!showGuides)}
            style={{ 
              width: '36px', height: '18px', background: showGuides ? 'var(--accent-1)' : '#1e293b', 
              borderRadius: '9px', position: 'relative', cursor: 'pointer', transition: '0.3s'
            }}
          >
            <div style={{ 
              width: '14px', height: '14px', background: 'white', borderRadius: '50%', 
              position: 'absolute', top: '2px', left: showGuides ? '20px' : '2px', transition: '0.3s' 
            }} />
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn btn-secondary" onClick={handleClear}><Trash2 size={16} /> Clear</button>
          <button 
            className="btn btn-secondary" 
            onClick={handleDownloadPDF}
            disabled={isGenerating}
          >
            {isGenerating ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Download size={16} /></motion.div> : <Download size={16} />} 
            PDF
          </button>
          <button className="btn btn-primary" onClick={handlePrint}>
            <Printer size={18} /> Print {pages.length} Pages
          </button>
        </div>
      </motion.div>

      {/* Live Preview Container */}
      <div className="preview-container" id="print-area">
        {pages.map((pageText, index) => (
          <motion.div 
            key={index}
            className="page-wrapper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{ marginBottom: '2rem' }}
          >
            <div className="print-page">
              {showGuides && (
                <>
                  <div className="margin-guide-left"></div>
                  <div className="margin-guide-right"></div>
                  <div className="margin-guide-top"></div>
                  <div className="page-lines">
                    {lines.map((_, i) => <div key={i} className="line-guide"></div>)}
                  </div>
                </>
              )}
              <div className="text-container">
                <div 
                  className="text-content"
                  style={{
                    fontFamily: `"${font}", cursive, sans-serif`,
                    fontSize: `${fontSize}px`,
                    letterSpacing: `${letterSpacing}px`,
                    wordSpacing: `${wordSpacing}px`,
                    transform: `translateY(${offsetY}px)`,
                    color: inkColor,
                    textShadow: inkBleed > 0 ? `0px 0px ${inkBleed}px ${inkColor}` : 'none',
                    opacity: 0.9,
                    mixBlendMode: 'multiply'
                  }}
                >
                  {pageText}
                </div>
              </div>
              <div style={{ position: 'absolute', bottom: '0.5cm', right: '1cm', fontSize: '0.6rem', color: 'rgba(0,0,0,0.2)' }}>
                Page {index + 1}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import { Sidebar } from './components/Sidebar';
import * as htmlToImage from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { useStore } from './store/useStore';

export default function App() {
  const [isExporting, setIsExporting] = useState(false);
  const { exportRatio } = useStore();

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Wait for fonts to load
      await document.fonts.ready;
      
      const pages = document.querySelectorAll('.export-page');
      if (pages.length === 0) return;

      if (pages.length === 1) {
        // Single page export
        const blob = await htmlToImage.toBlob(pages[0] as HTMLElement, {
          pixelRatio: 2, // High resolution
          skipFonts: true, // Skip font embedding for faster export
        });

        if (blob) {
          saveAs(blob, `card-${Date.now()}.png`);
        }
      } else {
        // Multi-page ZIP export
        const zip = new JSZip();
        
        for (let i = 0; i < pages.length; i++) {
          const blob = await htmlToImage.toBlob(pages[i] as HTMLElement, {
            pixelRatio: 2,
            skipFonts: true,
          });
          
          if (blob) {
            zip.file(`card-${i + 1}.png`, blob);
          }
        }
        
        const zipContent = await zip.generateAsync({ type: 'blob' });
        saveAs(zipContent, `cards-${Date.now()}.zip`);
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('导出失败，请重试');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 overflow-hidden font-sans">
      <div className="w-1/3 min-w-[300px] h-full shadow-lg z-10">
        <Editor />
      </div>
      <div className="flex-1 h-full flex flex-col relative">
        <Preview />
      </div>
      <Sidebar onExport={handleExport} isExporting={isExporting} />
    </div>
  );
}

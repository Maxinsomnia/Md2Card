import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import { useStore } from '../store/useStore';
import { md, initShiki } from '../utils/markdown';
import { format } from 'date-fns';
import clsx from 'clsx';

export const Preview: React.FC = () => {
  const { viewText, theme, exportRatio, watermark, showDate, title, titleFontSize, fontSize } = useStore();
  const [html, setHtml] = useState('');
  const [pages, setPages] = useState<string[]>([]);
  const [isReady, setIsReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initShiki().then(() => {
      setIsReady(true);
    });
  }, []);

  useEffect(() => {
    if (isReady) {
      setHtml(md.render(viewText));
    }
  }, [viewText, isReady]);

  useLayoutEffect(() => {
    if (!html || !hiddenRef.current) return;

    if (exportRatio === 'auto') {
      setPages([html]);
      return;
    }

    // Calculate pagination
    const calculatePages = () => {
      const hiddenBody = hiddenRef.current?.querySelector('.markdown-body');
      if (!hiddenBody) return;

      const cardWidth = 400;
      const totalHeight = exportRatio === '9:16' ? cardWidth * 16 / 9 : cardWidth * 4 / 3;
      // p-8 (32px top, 32px bottom) + watermark area (approx 64px)
      const baseAvailableHeight = totalHeight - 128;

      let titleHeight = 0;
      if (title) {
        const titleEl = hiddenRef.current?.querySelector('.font-bold.mb-6') as HTMLElement;
        if (titleEl) {
          const style = window.getComputedStyle(titleEl);
          titleHeight = titleEl.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
        }
      }

      const newPages: string[] = [];
      let currentPageHtml = '';
      let currentHeight = 0;
      let isFirstPage = true;

      Array.from(hiddenBody.children).forEach((child) => {
        const el = child as HTMLElement;
        const style = window.getComputedStyle(el);
        const marginTop = parseFloat(style.marginTop);
        const marginBottom = parseFloat(style.marginBottom);
        const elementHeight = el.offsetHeight + marginTop + marginBottom;

        const availableHeight = isFirstPage ? baseAvailableHeight - titleHeight : baseAvailableHeight;

        if (currentHeight + elementHeight > availableHeight && currentPageHtml !== '') {
          newPages.push(currentPageHtml);
          currentPageHtml = el.outerHTML;
          currentHeight = elementHeight;
          isFirstPage = false;
        } else {
          currentPageHtml += el.outerHTML;
          currentHeight += elementHeight;
        }
      });

      if (currentPageHtml !== '') {
        newPages.push(currentPageHtml);
      }

      setPages(newPages);
    };

    // Small delay to ensure styles and fonts are applied before measuring
    const timer = setTimeout(calculatePages, 50);
    return () => clearTimeout(timer);
  }, [html, exportRatio, theme, title, titleFontSize, fontSize]);

  const getThemeClasses = () => {
    switch (theme) {
      case 'dark': return 'bg-gray-900 text-gray-100 border-gray-800';
      case 'geek': return 'bg-black text-green-400 border-green-900 font-mono';
      case 'retro': return 'bg-[#f4ecd8] text-[#3e3a35] border-[#d4c5b0] font-serif';
      case 'ocean': return 'bg-sky-900 text-sky-50 border-sky-800';
      case 'sunset': return 'bg-orange-50 text-orange-900 border-orange-200';
      case 'forest': return 'bg-emerald-900 text-emerald-50 border-emerald-800';
      case 'lavender': return 'bg-purple-50 text-purple-900 border-purple-200';
      case 'light':
      default: return 'bg-white text-gray-900 border-gray-100';
    }
  };

  const getRatioClasses = () => {
    switch (exportRatio) {
      case '9:16': return 'aspect-[9/16]';
      case '3:4': return 'aspect-[3/4]';
      case 'auto':
      default: return 'min-h-[600px] h-auto';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-gray-100 p-8 flex flex-col items-center gap-8">
      {/* Hidden container for measuring */}
      <div 
        ref={hiddenRef}
        className={clsx(
          'absolute top-[-9999px] left-[-9999px] w-[400px] opacity-0 pointer-events-none',
          getThemeClasses()
        )}
      >
        <div className="p-8 flex-1 flex flex-col">
          {title && (
            <div 
              className="font-bold mb-6 leading-tight break-words" 
              style={{ fontSize: `${titleFontSize}px` }}
            >
              {title}
            </div>
          )}
          <div 
            className="prose max-w-none flex-1 markdown-body"
            style={{ fontSize: `${fontSize}px` }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>

      {/* Visible pages */}
      <div id="export-container" className="flex flex-col gap-8 items-center w-full">
        {pages.map((pageHtml, index) => (
          <div 
            key={index}
            data-page={index}
            className={clsx(
              'export-page relative w-[400px] shadow-2xl rounded-2xl overflow-hidden flex flex-col transition-colors duration-300 border shrink-0',
              getThemeClasses(),
              getRatioClasses()
            )}
          >
            <div className="p-8 flex-1 flex flex-col">
              {index === 0 && title && (
                <div 
                  className="font-bold mb-6 leading-tight break-words" 
                  style={{ fontSize: `${titleFontSize}px` }}
                >
                  {title}
                </div>
              )}
              <div 
                className="prose max-w-none flex-1 markdown-body"
                style={{ fontSize: `${fontSize}px` }}
                dangerouslySetInnerHTML={{ __html: pageHtml }}
              />
              
              <div className="mt-8 pt-4 border-t border-current/10 flex justify-between items-center text-xs opacity-60">
                {watermark && <span>{watermark}</span>}
                {showDate && <span>{format(new Date(), 'yyyy-MM-dd')}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

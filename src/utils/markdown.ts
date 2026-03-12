import MarkdownIt from 'markdown-it';
import mk from 'markdown-it-katex';
import { createHighlighter } from 'shiki';

let highlighter: any = null;

// Initialize shiki asynchronously
export const initShiki = async () => {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ['github-light', 'github-dark', 'nord'],
      langs: ['javascript', 'typescript', 'python', 'html', 'css', 'json', 'bash', 'markdown', 'rust', 'go', 'c', 'cpp', 'java'],
    });
  }
};

export const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: (str, lang) => {
    if (lang && highlighter) {
      try {
        return highlighter.codeToHtml(str, { lang, theme: 'nord' });
      } catch (e) {
        console.warn(`Failed to highlight language: ${lang}`, e);
      }
    }
    return '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + '</code></pre>';
  }
});

md.use(mk);

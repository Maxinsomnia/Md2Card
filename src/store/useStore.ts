import { create } from 'zustand';

export type Theme = 'light' | 'dark' | 'geek' | 'retro' | 'ocean' | 'sunset' | 'forest' | 'lavender';
export type ExportRatio = 'auto' | '9:16' | '3:4';

interface StoreState {
  originalText: string;
  viewText: string;
  theme: Theme;
  exportRatio: ExportRatio;
  watermark: string;
  showDate: boolean;
  enablePronounTransform: boolean;
  title: string;
  titleFontSize: number;
  fontSize: number;
  setOriginalText: (text: string) => void;
  setViewText: (text: string) => void;
  setTheme: (theme: Theme) => void;
  setExportRatio: (ratio: ExportRatio) => void;
  setWatermark: (watermark: string) => void;
  setShowDate: (show: boolean) => void;
  setEnablePronounTransform: (enable: boolean) => void;
  setTitle: (title: string) => void;
  setTitleFontSize: (size: number) => void;
  setFontSize: (size: number) => void;
  applyBoldFix: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  originalText: '# 欢迎使用 Markdown 卡片生成器\n\n在这里输入你的 **"Markdown"** 文本，支持代码块和公式：\n\n```javascript\nconsole.log("Hello World");\n```\n\n$$E = mc^2$$\n\n开启人称转换，你会发现“你”消失了，“我”变成了“专家”。',
  viewText: '# 欢迎使用 Markdown 卡片生成器\n\n在这里输入你的 **"Markdown"** 文本，支持代码块和公式：\n\n```javascript\nconsole.log("Hello World");\n```\n\n$$E = mc^2$$\n\n开启人称转换，你会发现“你”消失了，“我”变成了“专家”。',
  theme: 'light',
  exportRatio: 'auto',
  watermark: '@我的知识卡片',
  showDate: true,
  enablePronounTransform: false,
  title: '',
  titleFontSize: 24,
  fontSize: 14,

  setOriginalText: (text) => {
    set({ originalText: text });
    const { enablePronounTransform } = get();
    if (enablePronounTransform) {
      let newText = text.replace(/你/g, '');
      newText = newText.replace(/\byou\b/gi, 'I');
      newText = newText.replace(/我/g, '专家');
      set({ viewText: newText });
    } else {
      set({ viewText: text });
    }
  },
  setViewText: (text) => set({ viewText: text }),
  setTheme: (theme) => set({ theme }),
  setExportRatio: (ratio) => set({ exportRatio: ratio }),
  setWatermark: (watermark) => set({ watermark }),
  setShowDate: (show) => set({ showDate: show }),
  setEnablePronounTransform: (enable) => {
    set({ enablePronounTransform: enable });
    const { originalText } = get();
    if (enable) {
      let newText = originalText.replace(/你/g, '');
      newText = newText.replace(/\byou\b/gi, 'I');
      newText = newText.replace(/我/g, '专家');
      set({ viewText: newText });
    } else {
      set({ viewText: originalText });
    }
  },
  setTitle: (title) => set({ title }),
  setTitleFontSize: (titleFontSize) => set({ titleFontSize }),
  setFontSize: (fontSize) => set({ fontSize }),
  applyBoldFix: () => {
    const { originalText, enablePronounTransform } = get();
    // let fixedText = originalText.replace(/\*\*"([^"]*)"\*\*/g, ' **"$1"**');
    // fixedText = fixedText.replace(/\*\*”([^”]*)”\*\*/g, ' **”$1”**');
    // fixedText = fixedText.replace(/\*\*"([^"]*)/g, ' **"$1');
    // fixedText = fixedText.replace(/\*\*”([^”]*)/g, ' **”$1');

    // A simpler regex for the PRD requirement:
    // let finalFixedText = originalText.replace(/\*\*"/g, ' **"').replace(/\*\*”/g, ' **”');
    let finalFixedText = originalText
      // 1. 原逻辑：处理左侧的加粗引号，在前面加空格
      .replace(/\*\*"/g, ' **"')
      .replace(/\*\*”/g, ' **”')
      // 2. 新逻辑：处理右侧的加粗引号，且后面紧跟中文时，在后面加空格
      .replace(/"\*\*(?=[\u4e00-\u9fa5])/g, '"** ')
      .replace(/”\*\*(?=[\u4e00-\u9fa5])/g, '”** ');
    set({ originalText: finalFixedText });
    
    if (enablePronounTransform) {
      let newText = finalFixedText.replace(/你/g, '');
      newText = newText.replace(/\byou\b/gi, 'I');
      newText = newText.replace(/我/g, '专家');
      set({ viewText: newText });
    } else {
      set({ viewText: finalFixedText });
    }
  }
}));

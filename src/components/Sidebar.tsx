import React from 'react';
import { useStore, Theme, ExportRatio } from '../store/useStore';
import { Settings, Download, RefreshCw, Type } from 'lucide-react';

const THEMES: { id: Theme; name: string; color: string }[] = [
  { id: 'light', name: '极简白', color: '#ffffff' },
  { id: 'dark', name: '暗黑极客', color: '#1a202c' },
  { id: 'geek', name: '极客绿', color: '#00ff00' },
  { id: 'retro', name: '复古报纸', color: '#f5f5dc' },
  { id: 'ocean', name: '深海蓝', color: '#0ea5e9' },
  { id: 'sunset', name: '日落黄', color: '#f59e0b' },
  { id: 'forest', name: '森林绿', color: '#10b981' },
  { id: 'lavender', name: '薰衣草', color: '#8b5cf6' },
];

export const Sidebar: React.FC<{ onExport: () => void; isExporting: boolean }> = ({ onExport, isExporting }) => {
  const {
    theme, setTheme,
    exportRatio, setExportRatio,
    watermark, setWatermark,
    showDate, setShowDate,
    enablePronounTransform, setEnablePronounTransform,
    title, setTitle,
    titleFontSize, setTitleFontSize,
    fontSize, setFontSize,
    applyBoldFix
  } = useStore();

  return (
    <div className="w-80 bg-gray-50 border-l border-gray-200 h-full flex flex-col overflow-y-auto">
      <div className="p-6 flex-1 space-y-8">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Settings size={14} /> 基础设置
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">人称转换 (你-&gt;空, you-&gt;I, 我-&gt;专家)</label>
              <button 
                onClick={() => setEnablePronounTransform(!enablePronounTransform)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enablePronounTransform ? 'bg-indigo-600' : 'bg-gray-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enablePronounTransform ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">显示日期</label>
              <button 
                onClick={() => setShowDate(!showDate)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${showDate ? 'bg-indigo-600' : 'bg-gray-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showDate ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">自定义水印</label>
              <input 
                type="text" 
                value={watermark}
                onChange={(e) => setWatermark(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="例如：@我的知识卡片"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Type size={14} /> 排版设置
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-2">卡片大标题</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="输入标题文字..."
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-gray-700">标题字号</label>
                <span className="text-xs text-gray-500">{titleFontSize}px</span>
              </div>
              <input
                type="range"
                min="16"
                max="48"
                value={titleFontSize}
                onChange={(e) => setTitleFontSize(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-gray-700">正文字号</label>
                <span className="text-xs text-gray-500">{fontSize}px</span>
              </div>
              <input
                type="range"
                min="12"
                max="24"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">主题风格</h3>
          <div className="grid grid-cols-4 gap-3">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`w-full aspect-square rounded-full border-2 transition-all ${theme === t.id ? 'border-indigo-600 scale-110' : 'border-transparent hover:scale-105 shadow-sm'}`}
                style={{ backgroundColor: t.color }}
                title={t.name}
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">导出比例</h3>
          <div className="flex bg-gray-200 p-1 rounded-lg">
            {(['auto', '9:16', '3:4'] as ExportRatio[]).map((ratio) => (
              <button
                key={ratio}
                onClick={() => setExportRatio(ratio)}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${exportRatio === ratio ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {ratio === 'auto' ? '长图' : ratio}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-gray-200 bg-white space-y-3">
        <button
          onClick={applyBoldFix}
          className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <RefreshCw size={16} />
          预览 / 加粗矫正
        </button>
        <button
          onClick={onExport}
          disabled={isExporting}
          className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <Download size={16} />
          {isExporting ? '处理中...' : '生成并下载'}
        </button>
      </div>
    </div>
  );
};

import React from 'react';
import { Copy, Check } from 'lucide-react';

interface HookSelectorProps {
  hooks: string[];
}

const HookSelector: React.FC<HookSelectorProps> = ({ hooks }) => {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        🪝 Viral Hooks
        <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">First 3 seconds</span>
      </h2>
      <div className="space-y-3">
        {hooks.map((hook, idx) => (
          <div 
            key={idx} 
            className="group flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all cursor-pointer"
            onClick={() => handleCopy(hook, idx)}
          >
            <p className="font-medium text-gray-800 flex-1 mr-4">"{hook}"</p>
            <button 
              className="text-gray-400 hover:text-indigo-600 transition-colors"
              title="Copy to clipboard"
            >
              {copiedIndex === idx ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HookSelector;
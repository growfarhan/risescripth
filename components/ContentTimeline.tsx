import React from 'react';
import { ContentItem, ContentFormat } from '../types';
import { Clock, Film, Image as ImageIcon } from 'lucide-react';

interface ContentTimelineProps {
  items: ContentItem[];
  format: ContentFormat;
}

const ContentTimeline: React.FC<ContentTimelineProps> = ({ items, format }) => {
  const isReel = format === ContentFormat.REELS;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          {isReel ? <Film className="text-pink-500" /> : <ImageIcon className="text-blue-500" />}
          {isReel ? 'Reels Script & Timeline' : 'Carousel Slide Outline'}
        </h2>
        {isReel && (
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full flex items-center gap-1">
                <Clock size={14} /> Total Est: {items.reduce((acc, curr) => acc + (curr.duration_seconds || 0), 0)}s
            </span>
        )}
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.id} className="flex gap-4 relative">
            {/* Timeline Line */}
            {index !== items.length - 1 && (
              <div className="absolute left-[26px] top-10 bottom-[-20px] w-0.5 bg-gray-200 z-0"></div>
            )}
            
            {/* Index Badge */}
            <div className={`relative z-10 w-14 h-14 flex-shrink-0 rounded-xl flex items-center justify-center font-bold text-lg shadow-sm border
                ${isReel ? 'bg-pink-50 text-pink-600 border-pink-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
              {index + 1}
            </div>

            {/* Content Card */}
            <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-gray-300 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">
                  {item.sequence}
                </span>
                {item.duration_seconds && (
                  <span className="text-xs text-gray-400 font-mono">
                    {item.duration_seconds}s
                  </span>
                )}
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">Visual / Action</h4>
                  <p className="text-sm text-gray-900">{item.visual}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase mb-1">
                    {isReel ? 'Audio / Spoken' : 'Text on Slide'}
                  </h4>
                  <p className="text-sm text-gray-800 italic">"{item.script_or_caption}"</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentTimeline;
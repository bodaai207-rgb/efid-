import React, { useState } from 'react';
import { MarketingItem } from '../types';
import { Play, Download, Share2, Wand2, Trash2 } from 'lucide-react';
import { generateMarketingCaption } from '../services/geminiService';

interface MarketingFeedProps {
  feeds: MarketingItem[];
  isEditMode?: boolean;
  onDelete?: (id: string) => void;
}

export const MarketingFeed: React.FC<MarketingFeedProps> = ({ feeds, isEditMode, onDelete }) => {
  const [selectedItem, setSelectedItem] = useState<MarketingItem | null>(null);
  const [aiCaption, setAiCaption] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  const handleGenerateCaption = async (topic: string) => {
    setLoadingAi(true);
    const caption = await generateMarketingCaption(topic);
    setAiCaption(caption);
    setLoadingAi(false);
  };

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white tracking-wide">MARKETING <span className="font-light text-gray-400">HUB</span></h2>
        {!isEditMode && <button className="text-sm text-gray-400 hover:text-white transition-colors">عرض الكل</button>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {feeds.map((item) => (
          <div 
            key={item.id} 
            className={`group bg-efid-card border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col relative
                ${isEditMode ? 'border-dashed border-white/20 hover:border-red-500/50' : 'border-white/5 hover:border-white/20'}
            `}
          >
            {isEditMode && (
                <button 
                    onClick={() => onDelete && onDelete(item.id)}
                    className="absolute top-2 left-2 z-20 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    title="حذف"
                >
                    <Trash2 size={16} />
                </button>
            )}

            {/* Thumbnail */}
            <div className="relative h-48 overflow-hidden bg-gray-900 cursor-pointer" onClick={() => setSelectedItem(item)}>
              <img 
                src={item.thumbnailUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              
              {/* Type Badge */}
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
                <span className="text-[10px] text-white font-medium uppercase">{item.type}</span>
              </div>

              {item.type === 'VIDEO' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/40">
                    <Play size={16} className="text-white fill-white ml-0.5" />
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-white font-medium text-sm line-clamp-1 group-hover:text-gray-200 transition-colors">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-500 text-xs mb-4 line-clamp-2 flex-1">{item.description}</p>
              
              <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-auto">
                <span className="text-[10px] text-gray-600">{item.date}</span>
                <div className="flex gap-2">
                   <button 
                     onClick={() => handleGenerateCaption(item.title)}
                     className="text-gray-400 hover:text-white p-1.5 hover:bg-white/10 rounded-lg transition-all" 
                     title="توليد وصف بالذكاء الاصطناعي"
                   >
                     <Wand2 size={14} />
                   </button>
                   <button className="text-gray-400 hover:text-white p-1.5 hover:bg-white/10 rounded-lg transition-all">
                     <Download size={14} />
                   </button>
                   <button className="text-gray-400 hover:text-white p-1.5 hover:bg-white/10 rounded-lg transition-all">
                     <Share2 size={14} />
                   </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Caption Modal / Overlay Area for Demo */}
      {(aiCaption || loadingAi) && (
        <div className="mt-4 p-4 bg-gray-900/50 border border-white/10 rounded-xl max-w-2xl mx-auto backdrop-blur animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <Wand2 size={16} className="text-purple-400" />
            <span className="text-sm font-bold text-purple-400">مساعد EFID الذكي</span>
          </div>
          {loadingAi ? (
            <p className="text-gray-400 text-sm animate-pulse">جاري كتابة وصف إبداعي...</p>
          ) : (
            <>
              <p className="text-white text-sm leading-relaxed mb-2">"{aiCaption}"</p>
              <button 
                onClick={() => setAiCaption('')} 
                className="text-xs text-gray-500 hover:text-white underline"
              >
                إغلاق
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};
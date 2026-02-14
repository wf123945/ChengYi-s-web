import React from 'react';
import { MATERIALS_DATA, UPDATE_LOGS } from '../constants';
import { Download, Clock, ArrowRight, Image, Film, FileText, Heart } from 'lucide-react';

const Materials: React.FC = () => {
  // Helper to get icon component based on ID
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'm1': return <Image size={24} strokeWidth={1.5} />;
      case 'm2': return <Film size={24} strokeWidth={1.5} />;
      case 'm3': return <FileText size={24} strokeWidth={1.5} />;
      case 'm4': return <Heart size={24} strokeWidth={1.5} />;
      default: return <Image size={24} strokeWidth={1.5} />;
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Categories Grid */}
      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">物料仓库</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MATERIALS_DATA.map((item) => (
            <div 
              key={item.id}
              className="bg-white p-5 rounded-2xl shadow-sm border border-gray-50 flex items-center justify-between group hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cyGreen/5 rounded-full flex items-center justify-center text-cyGreen group-hover:bg-cyGreen group-hover:text-white transition-all duration-300">
                  {getCategoryIcon(item.id)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{item.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                </div>
              </div>
              <a 
                href={item.driveLink}
                className="w-10 h-10 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-cyGreen hover:text-white transition-colors"
              >
                <Download size={18} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Update Logs */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-50">
        <div className="flex items-center gap-2 mb-5">
          <Clock size={18} className="text-cyGreen" />
          <h3 className="font-bold text-gray-800">最近更新</h3>
        </div>
        
        <div className="relative border-l-2 border-gray-100 ml-2 space-y-6">
          {UPDATE_LOGS.map((log) => (
            <div key={log.id} className="relative pl-6">
              <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyGreen ring-4 ring-white"></div>
              <p className="text-xs font-mono text-gray-400 mb-1">{log.date}</p>
              <p className="text-sm text-gray-700">{log.content}</p>
            </div>
          ))}
        </div>
        
        <button className="w-full mt-6 py-2 text-xs text-gray-400 flex items-center justify-center gap-1 hover:text-cyGreen transition-colors">
          查看更多历史记录 <ArrowRight size={12} />
        </button>
      </section>

      {/* Gentle Reminder */}
      <div className="text-center p-6 bg-cyGreen/5 rounded-xl border border-cyGreen/10">
        <p className="text-xs text-cyGreen/80 leading-relaxed">
          温馨提示：<br/>
          所有物料仅供粉丝个人收藏、安利使用。<br/>
          请勿用于任何商业用途。
        </p>
      </div>
    </div>
  );
};

export default Materials;
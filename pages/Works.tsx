import React, { useState, useMemo } from 'react';
import { WorkType } from '../types';
import { WORKS_DATA } from '../constants';
import WorkCard from '../components/WorkCard';
import { Search } from 'lucide-react';

const Works: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'ALL', label: '全部' },
    { id: WorkType.DRAMA, label: '电视剧' },
    { id: WorkType.VARIETY, label: '综艺' },
    { id: WorkType.INTERVIEW, label: '采访' },
  ];

  const filteredWorks = useMemo(() => {
    return WORKS_DATA.filter(work => {
      const matchesTab = activeTab === 'ALL' || work.type === activeTab;
      const matchesSearch = work.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            work.recommendation.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="min-h-[80vh]">
      {/* Search Bar */}
      <div className="sticky top-[50px] md:top-[60px] z-30 bg-oatWhite pb-2 pt-1">
        <div className="relative">
          <input
            type="text"
            placeholder="搜一搜作品名称..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-cyGreen/50 bg-white text-sm"
          />
          <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-2 mb-4 sticky top-[105px] md:top-[115px] bg-oatWhite z-20 mask-linear">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-cyGreen text-white shadow-md transform scale-105'
                : 'bg-white text-gray-500 hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-slide-up">
        {filteredWorks.length > 0 ? (
          filteredWorks.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-gray-400">
            <p className="mb-2">🍃</p>
            <p className="text-sm">没有找到相关作品哦~</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Works;
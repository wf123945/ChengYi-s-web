import React from 'react';
import { Work } from '../types';
import { ExternalLink } from 'lucide-react';

interface WorkCardProps {
  work: Work;
}

const WorkCard: React.FC<WorkCardProps> = ({ work }) => {
  return (
    <a 
      href={work.link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="block group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={work.coverUrl} 
          alt={work.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-xs flex items-center gap-1">
            前往观看 <ExternalLink size={12} />
          </span>
        </div>
      </div>
      <div className="p-3">
        <div className="flex justify-between items-baseline mb-1">
          <h3 className="font-bold text-gray-800 text-lg truncate">{work.title}</h3>
          <span className="text-xs text-gray-500 font-mono">{work.year}</span>
        </div>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
          {work.recommendation}
        </p>
      </div>
    </a>
  );
};

export default WorkCard;
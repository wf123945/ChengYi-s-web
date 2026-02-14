import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WORKS_DATA, LATEST_NEWS, resolveImageLink } from '../constants';
import { ChevronRight, Star, Heart } from 'lucide-react';

const HERO_SLIDES = [
  "https://wf123945.oss-cn-qingdao.aliyuncs.com/img/yanhua1.jpg",
  "https://wf123945.oss-cn-qingdao.aliyuncs.com/img/yanhua2.jpg"
];

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // 自定义首页展示的代表作：莲花楼(1) - 放在首位, 长安二十四计(3), 赴山海(7)
  // 替代原本的直接切片，以展示更具代表性的作品，且不影响作品页面的排序
  const topWorksIds = ['1', '3', '7']; 
  const topWorks = topWorksIds.map(id => WORKS_DATA.find(w => w.id === id)).filter(Boolean) as typeof WORKS_DATA;
  
  // 更新为用户提供的入坑名场面封面图
  const highlightImage = resolveImageLink("https://wf123945.oss-cn-qingdao.aliyuncs.com/img/008t7g31gy1hgrs2vrdwej31hc0u0qj5.jpg");

  return (
    <div className="space-y-8">
      {/* Hero Section (Carousel) */}
      <section className="relative rounded-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] shadow-md group">
        {/* Slides */}
        {HERO_SLIDES.map((slide, index) => (
          <img 
            key={index}
            src={slide}
            alt={`Hero ${index + 1}`} 
            className={`absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          />
        ))}

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 z-20 pointer-events-none">
          <div className="transform translate-y-0 transition-transform duration-500">
            <h2 className="text-white font-hand text-2xl md:text-3xl mb-2 font-bold drop-shadow-md">
              "我不是演绎角色，我就是角色本身。"
            </h2>
            <p className="text-white/80 text-sm md:text-base font-serif italic drop-shadow-sm">
              ——少抱怨，多做事，准没错
            </p>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 right-4 flex gap-2 z-30">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white w-6' : 'bg-white/50 w-1.5 hover:bg-white/80'
              }`}
              aria-label={`Switch to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Quick Intro Card */}
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-50">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-cyGreen/10 flex items-center justify-center flex-shrink-0 text-3xl font-serif font-bold text-cyGreen">
            E
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">他是谁？</h3>
            <p className="text-gray-600 text-sm leading-relaxed text-justify">
              成毅，1990年5月17日出生于湖南省怀化市，中国内地男演员，毕业于中央戏剧学院。
              从《琉璃》中的禹司凤到《莲花楼》的李莲花，他用细腻的演技塑造了一个又一个深入人心的角色。
              台下的他谦逊低调，专注于表演本身，是粉丝心中温暖而有力量的存在。
            </p>
          </div>
        </div>
      </section>

      {/* Top Works */}
      <section>
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Star className="text-gold fill-gold" size={18} />
            代表作
          </h3>
          <Link to="/works" className="text-xs text-gray-400 flex items-center hover:text-cyGreen">
            全部 <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {topWorks.map((work) => (
            <a 
              key={work.id} 
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="aspect-[3/4] rounded-lg overflow-hidden mb-2 shadow-sm">
                <img 
                  src={work.coverUrl} 
                  alt={work.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-xs font-bold text-gray-700 text-center truncate">{work.title}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Highlights / Moment (Video Placeholder) */}
      <section>
        <h3 className="text-lg font-bold text-gray-800 mb-4 px-1 flex items-center gap-2">
          <Heart className="text-red-400 fill-red-400" size={18} />
          入坑名场面
        </h3>
        <a 
          href="https://weibo.com/tv/show/1034:5149257854812210?from=old_pc_videoshow"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-black rounded-xl overflow-hidden aspect-video relative group cursor-pointer"
        >
          <img 
             src={highlightImage}
             className="w-full h-full object-cover object-top opacity-80"
             alt="莲花楼红绸舞剑"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-cyGreen transition-colors duration-300">
               <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
            </div>
          </div>
          <p className="absolute bottom-3 left-3 text-white text-xs font-medium">
            🎬 莲花楼·红绸舞剑片段 (01:24)
          </p>
        </a>
      </section>

      {/* Latest News */}
      <section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
        <h3 className="text-lg font-bold text-gray-800 mb-4">最新动态</h3>
        <div className="space-y-4">
          {LATEST_NEWS.map((news) => (
            <div key={news.id} className="flex gap-3 items-start border-b border-gray-50 last:border-0 pb-3 last:pb-0">
              <span className="text-xs font-mono text-gray-400 pt-0.5">{news.date}</span>
              <div className="flex-1">
                <span className="inline-block px-1.5 py-0.5 bg-cyGreen/10 text-cyGreen text-[10px] rounded mb-1 mr-2 font-medium">
                  {news.tag}
                </span>
                <span className="text-sm text-gray-700 font-medium line-clamp-1">
                  {news.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Mobile Footer Area Placeholder for spacing */}
      <div className="h-4 md:hidden"></div>
    </div>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, MapPin, MessageCircle, Sparkles, Calendar, ChevronRight, Star, Heart, Flame,
  Clock, CheckCircle2, PlaneLanding, PlaneTakeoff
} from 'lucide-react';
import { DataService } from '../services/db';
import { Program } from '../types';

const Home: React.FC = () => {
  const [featuredPrograms, setFeaturedPrograms] = useState<Program[]>([]);
  const lineUrl = "https://line.me/ti/p/@647loexf";

  useEffect(() => {
    DataService.getPrograms().then(data => {
      const order = ['summer-spain-football', 'summer-korea-dance', 'summer-nz-academic'];
      const sorted = [...data].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      setFeaturedPrograms(sorted);
    });
  }, []);

  const summerSchedule = [
    { 
      id: 'spain', 
      title: '西班牙：足球與西語營', 
      dateRange: '06/30 — 07/11', 
      duration: '12 天',
      color: 'bg-brand-accent',
      icon: '🇪🇸',
      status: '即將額滿'
    },
    { 
      id: 'korea', 
      title: '韓國：K-POP 街舞營', 
      dateRange: '07/25 — 08/03', 
      duration: '10 天',
      color: 'bg-brand-primary',
      icon: '🇰🇷',
      status: '熱烈預約中'
    },
    { 
      id: 'nz', 
      title: '紐西蘭：全真插班計畫', 
      dateRange: '08/10 — 08/28', 
      duration: '3 週',
      color: 'bg-brand-ink',
      icon: '🇳🇿',
      status: '早鳥限定'
    }
  ];

  return (
    <div className="bg-brand-cream selection:bg-brand-accent selection:text-white font-sans pb-24 md:pb-0">
      
      {/* 1. MINIMAL HERO SECTION - 極簡親切文字 */}
      <section className="pt-36 pb-12 md:pt-56 md:pb-20">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <div className="animate-fade-in-up space-y-6">
            <div className="inline-flex items-center gap-2 bg-brand-primary/5 px-3 py-1.5 rounded-full border border-brand-primary/10 mb-4">
               <Star size={12} className="text-brand-accent" />
               <span className="text-brand-primary font-black tracking-widest uppercase text-[9px]">Lumen Stone 2026 Summer</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-serif font-black leading-tight text-brand-ink tracking-tighter">
              2026 暑期遊學團 <br/>
              <span className="text-brand-accent italic">開跑囉！</span>
            </h1>
            <p className="text-brand-sub text-base md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              給孩子一個不一樣的暑假！西班牙、韓國、紐西蘭三大路線同步啟動，陪孩子寫下最精彩的成長故事。
            </p>
          </div>
        </div>
      </section>

      {/* 2. SUMMER 2026 TIMELINE - 緊接時程表 */}
      <section className="py-20 bg-brand-primary text-white overflow-hidden rounded-t-[40px] md:rounded-t-[80px]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-2">
              <span className="text-brand-secondary font-black text-[10px] tracking-[0.4em] uppercase">Schedule Board</span>
              <h2 className="text-4xl font-serif font-black tracking-tight">夏季出團時程表</h2>
            </div>
            <p className="text-white/40 text-sm font-light max-w-sm">
              三條熱門路線，時間完美錯開。您可以根據孩子的興趣，挑選最適合的冒險時段。
            </p>
          </div>

          <div className="relative">
            {/* Desktop Timeline */}
            <div className="hidden lg:block relative py-12">
               <div className="grid grid-cols-3 border-b border-white/10 pb-4 mb-8">
                  <div className="text-xs font-black tracking-widest text-brand-secondary uppercase">June - July 六七月</div>
                  <div className="text-xs font-black tracking-widest text-brand-secondary uppercase">July - August 七八月</div>
                  <div className="text-xs font-black tracking-widest text-brand-secondary uppercase">August 八月下旬</div>
               </div>
               
               <div className="space-y-8">
                  {summerSchedule.map((item, idx) => (
                    <div key={item.id} className="relative h-20 flex items-center group">
                       <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <div 
                         className={`absolute h-12 rounded-full ${item.color} shadow-lg flex items-center px-6 transition-all duration-1000 reveal`}
                         style={{ 
                           left: idx === 0 ? '5%' : idx === 1 ? '40%' : '65%',
                           width: idx === 0 ? '25%' : idx === 1 ? '20%' : '30%',
                           transitionDelay: `${idx * 0.2}s`
                         }}
                       >
                         <span className="text-lg mr-3">{item.icon}</span>
                         <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-widest leading-none text-white">{item.title}</span>
                            <span className="text-[9px] text-white/70 font-bold">{item.dateRange}</span>
                         </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Mobile Timeline */}
            <div className="lg:hidden space-y-4">
               {summerSchedule.map((item, idx) => (
                 <div key={item.id} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center text-xl shadow-lg`}>
                          {item.icon}
                       </div>
                       <div className="flex flex-col">
                          <span className="text-xs font-black uppercase tracking-widest text-brand-secondary">{item.dateRange}</span>
                          <h4 className="text-sm font-bold text-white">{item.title}</h4>
                       </div>
                    </div>
                    <div className="text-right">
                       <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-white/10 rounded border border-white/10 text-brand-secondary">
                          {item.status}
                       </span>
                    </div>
                 </div>
               ))}
            </div>
          </div>
          
          <div className="mt-16 flex items-center gap-4 text-[10px] font-bold text-white/40 uppercase tracking-widest justify-center md:justify-start">
             <PlaneTakeoff size={14} />
             <span>點石團隊全程隨行，給家長最放心的陪伴</span>
          </div>
        </div>
      </section>

      {/* 3. PROGRAMS SNAP BOARD */}
      <section id="activity-board" className="py-24 bg-white border-y border-brand-border">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
             <div className="space-y-2">
                <div className="flex items-center gap-2 text-brand-accent font-black text-[10px] uppercase tracking-[0.4em]">
                   <Flame size={14} className="animate-pulse" /> Popular Choices
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-black text-brand-ink tracking-tight">精選營隊詳情</h2>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredPrograms.map((program) => (
              <Link 
                to={`/programs/${program.id}`} 
                key={program.id} 
                className="group relative bg-white border border-brand-border rounded-xl overflow-hidden hover:shadow-heavy transition-all duration-500 shadow-zen"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                   <img src={program.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={program.title} />
                   <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/60 via-transparent to-transparent"></div>
                   <div className="absolute bottom-6 left-6 right-6">
                      <span className="bg-brand-accent text-white px-3 py-1 rounded-sm text-[8px] font-black uppercase tracking-widest inline-block mb-3">
                        {program.country} · {program.city}
                      </span>
                      <h3 className="text-xl font-serif font-black text-white leading-tight">{program.title}</h3>
                   </div>
                </div>
                <div className="p-8">
                   <div className="flex flex-wrap gap-2 mb-6">
                      {program.highlights.slice(0, 2).map((h, i) => (
                        <span key={i} className="text-[9px] font-black border border-brand-border text-brand-sub px-3 py-1 rounded-sm uppercase tracking-widest">{h}</span>
                      ))}
                   </div>
                   <div className="pt-4 flex items-center justify-between border-t border-brand-border">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-brand-sub uppercase opacity-60">2026 預估費用</span>
                        <span className="text-base font-serif font-black text-brand-primary">{program.price}</span>
                      </div>
                      <div className="w-10 h-10 bg-brand-cream rounded-xl flex items-center justify-center text-brand-accent group-hover:bg-brand-primary group-hover:text-white transition-all">
                        <ArrowRight size={18} />
                      </div>
                   </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;

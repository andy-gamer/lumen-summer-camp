
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, CheckCircle, ArrowLeft, MessageCircle, Sparkles, Map, Building, 
  GraduationCap, School, ShieldCheck, ChevronRight, LayoutList, Target, Award, Users,
  Car, Info, Smartphone, ShieldAlert
} from 'lucide-react';
import { DataService } from '../services/db';
import { Program } from '../types';

const ProgramDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [program, setProgram] = useState<Program | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('');
  
  const contentTopRef = useRef<HTMLDivElement>(null);
  const lineUrl = "https://line.me/ti/p/@647loexf";

  useEffect(() => {
    const fetchProgram = async () => {
        if (id) {
            setLoading(true);
            const data = await DataService.getProgramById(id);
            if (data) {
              setProgram(data);
              if (data.optionalRoutes?.length) {
                setSelectedRouteId(data.optionalRoutes[0].id);
              }
            }
            setLoading(false);
        }
    };
    fetchProgram();
  }, [id]);

  // 優化分頁切換：回到開頭錨點
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    
    // 延遲一點點確保 React 狀態更新與渲染
    setTimeout(() => {
      if (contentTopRef.current) {
        const headerOffset = 100; // 考慮到 Sticky Navbar 的高度
        const elementPosition = contentTopRef.current.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 10);
  };

  const currentRoute = useMemo(() => {
    if (!program) return null;
    if (program.optionalRoutes?.length) {
      return program.optionalRoutes.find(r => r.id === selectedRouteId) || program.optionalRoutes[0];
    }
    return { days: program.itinerary };
  }, [program, selectedRouteId]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-brand-cream">
      <div className="w-12 h-12 border-2 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin"></div>
    </div>
  );

  if (!program) return null;

  return (
    <div className="bg-brand-cream font-sans min-h-screen text-brand-ink pb-32">
      
      {/* 1. HERO SECTION */}
      <div className="relative h-[45vh] md:h-[65vh] overflow-hidden">
        <img src={program.image} className="w-full h-full object-cover" alt={program.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-brand-ink/10 to-transparent"></div>
        <div className="absolute top-24 left-6">
          <Link to="/programs" className="flex items-center gap-2 bg-white/95 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm border border-brand-border transition-all hover:bg-brand-primary hover:text-white">
            <ArrowLeft size={14} /> Back
          </Link>
        </div>
        <div className="absolute bottom-12 left-6 right-6 lg:left-12">
           <div className="inline-flex items-center gap-2 bg-brand-accent text-white px-3 py-1 rounded-sm text-[9px] font-black uppercase tracking-widest mb-4">
             <Sparkles size={10} /> 2026 夏季限定
          </div>
          <h1 className="text-4xl md:text-7xl font-serif font-black text-brand-ink leading-none tracking-tighter max-w-4xl">
            {program.title}
          </h1>
        </div>
      </div>

      {/* 2. NAVIGATION TABS - 錨點起點 */}
      <div className="sticky top-16 md:top-20 z-40 bg-brand-cream/95 backdrop-blur-md border-y border-brand-border" ref={contentTopRef}>
        <div className="container mx-auto px-6 relative">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-3 pr-20 md:pr-0">
            {[
              { id: 'itinerary', label: '行程介紹', icon: <Map size={14}/> },
              { id: 'school', label: '學校介紹', icon: <Building size={14}/> },
              { id: 'course', label: '課程介紹', icon: <GraduationCap size={14}/> },
              { id: 'faq', label: 'Q&A', icon: <MessageCircle size={14}/> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-brand-primary text-white shadow-md' : 'text-brand-sub hover:bg-brand-border/30'}`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
          <div className="md:hidden absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-cream to-transparent pointer-events-none flex items-center justify-end pr-4">
             <div className="flex items-center gap-1 text-[9px] font-black text-brand-accent animate-pulse">
                <span>滑動</span> <ChevronRight size={12} />
             </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="flex-grow">
            {activeTab === 'itinerary' && (
              <div className="space-y-16 animate-fade-in-up">
                {program.optionalRoutes && (
                  <div className="bg-white p-8 rounded-xl border border-brand-border shadow-sm">
                    <p className="text-[10px] font-black text-brand-accent uppercase tracking-widest mb-6 flex items-center gap-2"><MapPin size={14}/> 第一階段：旅遊路線 A/B 選擇</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {program.optionalRoutes.map(route => (
                        <button
                          key={route.id}
                          onClick={() => setSelectedRouteId(route.id)}
                          className={`p-6 rounded-xl border-2 text-left transition-all ${selectedRouteId === route.id ? 'bg-brand-primary border-brand-primary text-white shadow-lg' : 'bg-brand-cream border-brand-border text-brand-ink'}`}
                        >
                          <span className="block text-xs font-black uppercase tracking-widest mb-2 opacity-60">Phase 1 Option</span>
                          <span className="text-sm font-bold">{route.routeName}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="relative pl-12 border-l border-brand-border space-y-24 ml-4">
                   {currentRoute?.days.map((day, idx) => (
                      <div key={idx} className="relative group">
                         <div className="absolute -left-[53px] top-0 w-2 h-2 rounded-full bg-brand-accent group-hover:scale-150 transition-transform"></div>
                         <div className="flex flex-col md:flex-row gap-10">
                            <div className="w-full md:w-[40%] shrink-0">
                               <div className="aspect-[4/3] overflow-hidden rounded-xl border border-brand-border">
                                  <img src={day.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={day.day} />
                               </div>
                            </div>
                            <div className="flex-grow pt-2">
                               <span className="text-brand-accent font-black text-[11px] uppercase tracking-[0.4em] block mb-4">{day.day} · {day.location}</span>
                               <h3 className="text-2xl font-serif font-black text-brand-ink mb-4">{day.title}</h3>
                               <p className="text-brand-sub text-base font-light leading-relaxed text-justify">
                                  {day.content}
                                </p>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
              </div>
            )}

            {activeTab === 'school' && (
              <div className="space-y-12 animate-fade-in-up">
                 <div className="bg-white p-10 rounded-xl border border-brand-border shadow-zen">
                    <h2 className="text-3xl font-serif font-black text-brand-ink mb-10 flex items-center gap-3">
                      <Building size={24} className="text-brand-primary" /> 校園環境設施
                    </h2>
                    
                    <div className="space-y-16">
                       {program.schoolInfo.desc.split('\n\n').map((para, pIdx) => (
                         <div key={pIdx} className="grid grid-cols-1 gap-8">
                            <div className={`p-8 rounded-2xl ${para.includes('Enforex') ? 'bg-brand-cream border-l-4 border-brand-primary' : 'bg-brand-accent/5 border-l-4 border-brand-accent'}`}>
                               <h4 className="text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                                  {para.includes('Enforex') ? <School size={16}/> : <Target size={16}/>}
                                  {para.includes('Enforex') ? 'Enforex Madrid 旗艦校區' : '皇家馬德里基金會 Valdebebas'}
                               </h4>
                               <p className="text-brand-sub text-base font-light leading-loose whitespace-pre-line text-justify">
                                  {para}
                               </p>
                            </div>
                         </div>
                       ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 mb-10">
                        {program.schoolInfo.images.map((img, i) => (
                           <div key={i} className="aspect-video overflow-hidden rounded-xl border border-brand-border">
                              <img src={img} className="w-full h-full object-cover" alt="School Environment" />
                           </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-10 border-t border-brand-border">
                       {program.schoolInfo.facilities.map((f, i) => (
                         <div key={i} className="flex items-center gap-3 p-4 border border-brand-border rounded-lg text-sm font-bold text-brand-sub">
                            <CheckCircle size={16} className="text-brand-primary" /> {f}
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'course' && (
              <div className="space-y-12 animate-fade-in-up">
                 <div className="bg-brand-primary p-12 rounded-xl text-white space-y-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                       <GraduationCap size={200} />
                    </div>
                    <div className="space-y-4 relative z-10">
                       <span className="text-brand-secondary font-black tracking-widest text-[10px] uppercase">Official Curriculum</span>
                       <h2 className="text-3xl font-serif font-black">{program.livingInfo.type}</h2>
                    </div>
                    
                    <div className="space-y-10 relative z-10">
                       {program.livingInfo.desc.split('\n\n').map((para, idx) => (
                         <div key={idx} className="bg-white/10 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <h4 className="text-xs font-black text-brand-secondary uppercase tracking-widest mb-4 flex items-center gap-2">
                               {idx === 0 ? <MessageCircle size={16}/> : <Award size={16}/>}
                               {idx === 0 ? '全球認證教學法' : '專業技能核心'}
                            </h4>
                            <p className="text-white/80 font-light text-base leading-relaxed whitespace-pre-line text-justify">
                               {para}
                            </p>
                         </div>
                       ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 relative z-10">
                       {program.livingInfo.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-4 bg-white/5 p-6 rounded-xl border border-white/10">
                             <CheckCircle size={18} className="text-brand-accent" />
                             <span className="text-sm font-bold">{item}</span>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-4 animate-fade-in-up">
                {program.faqs.map((faq, i) => (
                  <div key={i} className="bg-white p-10 rounded-xl border border-brand-border hover:border-brand-primary transition-all">
                     <h4 className="font-serif font-black text-xl text-brand-ink mb-4">Q: {faq.q}</h4>
                     <p className="text-brand-sub text-base font-light leading-relaxed">A: {faq.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="lg:w-[400px] shrink-0">
             <div className="sticky top-32 space-y-6">
                <div className="bg-white border border-brand-border p-10 rounded-xl shadow-zen space-y-8">
                   <div className="space-y-2">
                      <p className="text-[10px] text-brand-accent font-black uppercase tracking-widest">2026 Estimated Cost</p>
                      <p className="text-2xl font-serif font-black text-brand-primary">{program.price}</p>
                   </div>

                   <div className="pt-8 border-t border-brand-border space-y-8">
                      <div className="space-y-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-brand-ink/40">包含清單 Inclusions</p>
                        <div className="grid grid-cols-1 gap-3">
                           {[
                             { icon: <Building size={14}/>, label: "全程住宿規劃 (含學生宿點)" },
                             { icon: <Users size={14}/>, label: "點石專屬中文領隊全程隨行" },
                             { icon: <Car size={14}/>, label: "專屬包車 (機場/校區接送)" },
                             { icon: <ShieldCheck size={14}/>, label: "專業代辦手續服務費" }
                           ].map((inc, i) => (
                             <div key={i} className="flex items-start gap-3 text-xs font-bold text-brand-sub">
                                <div className="text-brand-primary mt-0.5">{inc.icon}</div>
                                <span>{inc.label}</span>
                             </div>
                           ))}
                        </div>
                      </div>

                      <div className="bg-brand-cream/50 p-6 rounded-xl space-y-4 border border-brand-border/50">
                        <p className="text-[10px] font-black uppercase tracking-widest text-brand-accent flex items-center gap-2">
                           <Info size={12}/> 加購項目 Add-ons
                        </p>
                        <div className="grid grid-cols-1 gap-3">
                           {[
                             { icon: <ShieldAlert size={14}/>, label: "海外緊急醫療保險" },
                             { icon: <Smartphone size={14}/>, label: "海外專屬數據 eSIM" },
                             { icon: <Map size={14}/>, label: "週末城市深度漫遊行程" }
                           ].map((add, i) => (
                             <div key={i} className="flex items-start gap-3 text-[11px] font-medium text-brand-ink/60 italic">
                                <div className="text-brand-accent mt-0.5">{add.icon}</div>
                                <span>{add.label}</span>
                             </div>
                           ))}
                        </div>
                      </div>
                   </div>

                   <div className="space-y-3 pt-4">
                      <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="block w-full bg-[#06C755] text-white py-5 rounded-xl text-center font-black text-[12px] uppercase tracking-widest hover:brightness-95 transition-all flex items-center justify-center gap-3 shadow-lg">
                        諮詢詳情 LINE 專員 <MessageCircle size={20} />
                      </a>
                   </div>
                </div>
                
                <div className="bg-brand-primary p-8 rounded-xl text-white">
                   <h4 className="text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Sparkles size={14}/> 報名提示
                   </h4>
                   <p className="text-xs font-light leading-relaxed opacity-80">
                      2026 夏季名額有限，建議提前 4-6 個月開始預約。
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProgramDetail;

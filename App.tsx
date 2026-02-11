
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AIConsultant from './components/AIConsultant';
import FeedbackSurvey from './components/FeedbackSurvey';
import { 
  Settings2, 
  MessageSquare, 
  ChevronRight, 
  Star,
  Zap,
  Music,
  ArrowRight
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'survey' | 'feedback'>('home');

  // 스크롤 제어: 페이지 진입 시 상단으로 이동
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  if (view === 'survey') {
    return (
      <div className="min-h-screen bg-gray-50">
        <AIConsultant onBack={() => setView('home')} />
      </div>
    );
  }

  if (view === 'feedback') {
    return (
      <div className="min-h-screen bg-gray-50">
        <FeedbackSurvey onBack={() => setView('home')} />
      </div>
    );
  }

  return (
    <div className="min-h-screen selection:bg-salty-green selection:text-salty-navy">
      <Navbar onStartSurvey={() => setView('survey')} />

      {/* Hero Section */}
      <header className="relative pt-20 pb-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 relative z-10">
            <div className="inline-block bg-salty-green/20 text-salty-navy px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase">
              PREMIUM CUSTOM REED LAB
            </div>
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-black leading-[1.05] text-salty-navy tracking-tighter lowercase">
                adding salt<br />
                on your<br />
                performance.<br />
                <span className="text-salty-green">saltyreed</span>
              </h1>
            </div>
            <div className="text-xl text-gray-500 max-w-lg leading-relaxed font-medium">
              <p>자신에게 맞는 리드를 만날 때, 연주는 완성됩니다.</p>
              <p>'어디서든 편하게 만나는, 나만의 리드제작자'</p>
              <p><span className="text-salty-navy font-bold">솔티리드가 당신과 함께합니다.</span></p>
            </div>
            <div className="flex flex-wrap gap-5">
              <button 
                onClick={() => setView('survey')}
                className="bg-salty-navy text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-opacity-90 transition-all shadow-2xl shadow-blue-900/20 flex items-center gap-3 group"
              >
                맞춤리드 진단하기
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setView('feedback')}
                className="border-2 border-salty-navy text-salty-navy px-10 py-5 rounded-2xl font-black text-xl hover:bg-gray-50 transition-all"
              >
                리드 피드백&재주문
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-salty-green rounded-full blur-[100px] opacity-20 animate-pulse" />
            <div className="bg-gray-100 p-2 rounded-[50px] shadow-2xl overflow-hidden relative group border border-gray-100">
                {/* 사용자 제공 이미지로 교체됨: 파일명을 hero-image.jpg로 저장하여 프로젝트 루트에 배치하세요 */}
                <img 
                src="./hero-image.jpg" 
                alt="Artisan SaltyReed Making Process" 
                className="rounded-[42px] object-cover w-full h-[650px] transition-transform duration-1000 group-hover:scale-105"
                onError={(e) => {
                  // 이미지가 없을 경우를 대비한 백업 Unsplash 이미지 (작업대 느낌)
                  e.currentTarget.src = "https://images.unsplash.com/photo-1515516089376-88db1e26e9c0?q=80&w=1200&auto=format&fit=crop";
                }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-10 left-10 text-white flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Music className="text-salty-green w-5 h-5" />
                    <span className="font-black text-lg tracking-tighter uppercase italic">Atelier SaltyReed</span>
                  </div>
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Crafted with Precision & Salt</p>
                </div>
            </div>
          </div>
        </div>
      </header>

      {/* Brand History */}
      <section id="features" className="py-32 bg-gray-50/50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-6">
            <div className="max-w-xl">
              <h2 className="text-5xl font-black text-salty-navy mb-6 italic lowercase tracking-tighter">Brand History</h2>
              <p className="text-gray-400 font-medium text-lg leading-relaxed">솔티리드는 연주자의 '간'을 맞추기 위해 리드 제작의 본질에 집중합니다. 우리는 단순한 소모품이 아닌, 연주의 동반자를 만듭니다.</p>
            </div>
            <div className="text-salty-green font-black text-2xl italic tracking-tighter uppercase border-b-4 border-salty-green pb-2">Est. 2024</div>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Settings2 />, title: "Precision Scrape", desc: "0.01mm 단위의 정밀한 스크랩으로 고음역대 반응을 극대화합니다." },
              { icon: <Zap />, title: "Instant Response", desc: "첫 호흡부터 끝음까지 지치지 않는 최적의 저항감을 찾아드립니다." },
              { icon: <MessageSquare />, title: "Direct Feedback", desc: "도착 후 7일 이내, 영상 피드백을 통해 미세 조정을 지원합니다." },
              { icon: <Star />, title: "Elite Material", desc: "남프랑스 Var 지역에서 선별된 최상급 Cane만을 고집합니다." }
            ].map((f, i) => (
              <div key={i} className="bg-white p-12 rounded-[40px] border border-gray-100 hover:border-salty-green transition-all group shadow-sm hover:shadow-2xl">
                <div className="w-16 h-16 bg-gray-50 text-salty-navy rounded-2xl flex items-center justify-center mb-10 group-hover:bg-salty-green group-hover:text-salty-navy transition-all transform group-hover:-rotate-12">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-black text-salty-navy mb-4 tracking-tight">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-5 gap-16">
          <div className="md:col-span-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-salty-green rounded-full flex items-center justify-center">
                <span className="text-salty-navy font-black text-[10px]">SALT</span>
              </div>
              <span className="text-3xl font-black text-salty-navy tracking-tighter lowercase">saltyreed</span>
            </div>
            <p className="text-gray-400 font-medium max-w-sm leading-relaxed">
              솔티리드는 연주자의 고민을 이해합니다. 가장 개인적인 악기 소모품인 리드를 가장 과학적인 방법으로 제작합니다.
            </p>
          </div>
          <div>
            <h4 className="font-black text-salty-navy mb-8 uppercase tracking-widest text-[10px]">Navigation</h4>
            <ul className="text-sm font-bold text-gray-400 space-y-5">
              <li className="hover:text-salty-navy cursor-pointer transition-colors">브랜드 히스토리</li>
              <li className="hover:text-salty-navy cursor-pointer transition-colors">문의</li>
              <li className="hover:text-salty-navy cursor-pointer transition-colors">마이페이지</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-salty-navy mb-8 uppercase tracking-widest text-[10px]">Support</h4>
            <ul className="text-sm font-bold text-gray-400 space-y-5">
              <li className="hover:text-salty-navy cursor-pointer transition-colors">자주 묻는 질문</li>
              <li className="hover:text-salty-navy cursor-pointer transition-colors">배송 정책</li>
              <li className="hover:text-salty-navy cursor-pointer transition-colors">제작 의뢰 상담</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-salty-navy mb-8 uppercase tracking-widest text-[10px]">Contact</h4>
            <p className="text-sm font-bold text-gray-400 leading-relaxed">
              hello@saltyreed.com<br/>
              서울특별시 강남구 테헤란로
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-24 pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">
          <span>© 2024 SALTYREED LAB. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-10">
              <span className="hover:text-salty-navy cursor-pointer">Privacy Policy</span>
              <span className="hover:text-salty-navy cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

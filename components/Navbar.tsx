
import React from 'react';

interface NavbarProps {
  onStartSurvey: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onStartSurvey }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-salty-green rounded-full flex items-center justify-center overflow-hidden">
                <span className="text-salty-navy font-black text-[8px]">SALT</span>
            </div>
            <span className="text-2xl font-black text-salty-navy tracking-tighter lowercase">
              saltyreed
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-10 text-sm font-bold text-gray-500">
            <a href="#features" className="hover:text-salty-navy transition-colors">브랜드 히스토리</a>
            <button onClick={onStartSurvey} className="hover:text-salty-navy transition-colors">맞춤진단</button>
            <a href="#pricing" className="hover:text-salty-navy transition-colors">마이페이지</a>
            <button className="bg-salty-navy text-white px-6 py-2.5 rounded-xl hover:bg-opacity-90 transition-all">
              로그인
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

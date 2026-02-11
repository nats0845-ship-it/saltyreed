
import React, { useState } from 'react';
import { 
  Wand2, 
  Loader2, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Music, 
  Heart, 
  MessageSquare,
  Home,
  X
} from 'lucide-react';
import { getReedRecommendation } from '../services/geminiService';
import { ReedConfig, RecommendationResponse } from '../types';

interface AIConsultantProps {
  onBack: () => void;
}

const AIConsultant: React.FC<AIConsultantProps> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResponse | null>(null);
  
  const [config, setConfig] = useState<ReedConfig>({
    discovery: '',
    role: '취미',
    experience: '1년 미만',
    instrument: '',
    thickness: '보통',
    toneColor: '무난하고 깔끔한 음색',
    toneColorCustom: '',
    resistance: '적당한 저항감이 있는 리드',
    concerns: [],
    habits: '특별한 문제는 없어요',
    additionalNotes: ''
  });

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const toggleConcern = (val: string) => {
    setConfig(prev => ({
      ...prev,
      concerns: prev.concerns.includes(val) 
        ? prev.concerns.filter(c => c !== val) 
        : [...prev.concerns, val]
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await getReedRecommendation(config);
      setResult(res);
      setStep(5); // 결과 단계
    } catch (error) {
      console.error(error);
      alert("분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Survey Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={onBack} className="text-gray-400 hover:text-salty-navy flex items-center gap-2 font-bold text-sm transition-all">
            <X className="w-5 h-5" /> 닫기
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-salty-green rounded-full" />
            <span className="font-black text-salty-navy lowercase tracking-tighter">saltyreed lab</span>
          </div>
          <div className="text-[10px] font-black text-salty-green uppercase tracking-widest">Diagnosis</div>
        </div>
      </div>

      <main className="pt-32 pb-24 max-w-2xl mx-auto px-6">
        {step < 5 && (
          <div className="mb-12">
            <div className="flex justify-between items-end mb-4">
              <div>
                <span className="text-[10px] font-black text-salty-green uppercase tracking-[0.3em] block mb-1">Section 0{step}</span>
                <h2 className="text-3xl font-black text-salty-navy tracking-tight italic">
                  {step === 1 && "PART 1. 반가운 첫 만남"}
                  {step === 2 && "PART 2. 당신의 취향을 읽다"}
                  {step === 3 && "PART 3. 고민을 나누다"}
                  {step === 4 && "PART 4. 제작자에게 전하는 메시지"}
                </h2>
              </div>
              <span className="text-xs font-black text-gray-300">{step}/4</span>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-salty-green transition-all duration-700 ease-out"
                style={{ width: `${(step/4)*100}%` }}
              />
            </div>
          </div>
        )}

        {/* Step Contents */}
        <div className="min-h-[400px]">
          {step === 1 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
              <p className="text-gray-400 font-medium leading-relaxed italic">"솔티리드와의 첫 인연, 어떤 기대로 찾아주셨나요?"</p>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-bold text-salty-navy mb-4">솔티리드를 어떻게 알고 찾아오셨나요?</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['지인 추천', '유튜브', '네이버 검색', '온라인 커뮤니티', '기타'].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setConfig({...config, discovery: opt})}
                        className={`py-4 px-4 rounded-xl border-2 text-sm font-bold transition-all ${config.discovery === opt ? 'border-salty-green bg-salty-green/5 text-salty-navy' : 'border-gray-50 text-gray-400 hover:border-gray-100'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-sm font-bold text-salty-navy">현재 어떤 연주 활동을 하고 계신가요?</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">연주 구분</label>
                      <select 
                        className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-salty-green outline-none font-bold text-salty-navy"
                        value={config.role}
                        onChange={e => setConfig({...config, role: e.target.value})}
                      >
                        <option>취미</option>
                        <option>전공생(입시 포함)</option>
                        <option>전문 연주자</option>
                        <option>교육자</option>
                        <option>기타</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">연주 경력</label>
                      <select 
                        className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-salty-green outline-none font-bold text-salty-navy"
                        value={config.experience}
                        onChange={e => setConfig({...config, experience: e.target.value})}
                      >
                        <option value="1년 미만">1년 미만</option>
                        {Array.from({length: 49}, (_, i) => (
                          <option key={i+1} value={`${i+1}년`}>{i+1}년</option>
                        ))}
                        <option value="50년 이상">50년 이상</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-salty-navy mb-4">사용 중인 악기의 모델명은 무엇인가요?</label>
                  <input 
                    type="text"
                    placeholder="예: 마리고 901, 부페 오르페오 등"
                    className="w-full bg-gray-50 border-none rounded-xl p-5 focus:ring-2 focus:ring-salty-green outline-none font-bold text-salty-navy placeholder:text-gray-300 transition-all"
                    value={config.instrument}
                    onChange={e => setConfig({...config, instrument: e.target.value})}
                  />
                  <p className="text-[10px] text-salty-green mt-3 font-black uppercase tracking-widest flex items-center gap-2">
                    <Music className="w-3 h-3" /> 악기마다 가진 고유의 특성에 맞춰 더 정밀하게 제작해 드립니다.
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
              <p className="text-gray-400 font-medium leading-relaxed italic">"완벽한 리드는 없지만, 당신에게 '편안한' 리드는 분명히 있습니다."</p>

              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-bold text-salty-navy mb-4">선호하시는 리드의 두께(반응성)는 어느 정도인가요?</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['두꺼움', '보통', '얇음', '잘 모르겠음'].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setConfig({...config, thickness: opt})}
                        className={`py-5 rounded-xl border-2 font-bold transition-all ${config.thickness === opt ? 'border-salty-green bg-salty-green/5 text-salty-navy' : 'border-gray-50 text-gray-400'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-salty-navy mb-4">지향하시는 소리의 성향(음색)은 무엇인가요?</label>
                  <div className="space-y-3">
                    {[
                      { label: '어둡고 깊은 음색', desc: '포근하고 중후하며, 무게감 있는 소리' },
                      { label: '무난하고 깔끔한 음색', desc: '치우침 없이 명확하고 표준적인 소리' },
                      { label: '밝은 음색', desc: '명확하고 화려하게 뻗어 나가는 소리' },
                      { label: '기타', desc: '직접 입력하기' }
                    ].map(opt => (
                      <button 
                        key={opt.label}
                        onClick={() => setConfig({...config, toneColor: opt.label})}
                        className={`w-full text-left p-6 rounded-2xl border-2 transition-all ${config.toneColor === opt.label ? 'border-salty-green bg-salty-green/5' : 'border-gray-50'}`}
                      >
                        <div className="font-black text-salty-navy text-lg">{opt.label}</div>
                        <div className="text-xs text-gray-400 mt-1 font-medium">{opt.desc}</div>
                      </button>
                    ))}
                    {config.toneColor === '기타' && (
                      <input 
                        type="text" 
                        placeholder="지향하는 소리를 자유롭게 적어주세요."
                        className="w-full bg-gray-50 border-b-2 border-salty-green p-4 outline-none font-bold text-salty-navy animate-in slide-in-from-top-2"
                        value={config.toneColorCustom}
                        onChange={e => setConfig({...config, toneColorCustom: e.target.value})}
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-salty-navy mb-4">어떤 연주감(저항감)을 가진 리드를 선호하시나요?</label>
                  <div className="space-y-3">
                    {[
                      { id: '적당한 저항감이 있는 리드', desc: '호흡을 든든하게 받쳐주어 소리를 컨트롤하기 편한 리드' },
                      { id: '저항 없이 시원하게 불리는 리드', desc: '바람이 막힘없이 빠져나가 호흡이 편안하고 가벼운 리드' },
                      { id: '잘 모르겠어요', desc: '첫 주문이니 제작자님의 추천에 따라 써보고 말씀드릴게요!' }
                    ].map(opt => (
                      <button 
                        key={opt.id}
                        onClick={() => setConfig({...config, resistance: opt.id})}
                        className={`w-full text-left p-6 rounded-2xl border-2 transition-all ${config.resistance === opt.id ? 'border-salty-green bg-salty-green/5' : 'border-gray-50'}`}
                      >
                        <div className="font-black text-salty-navy">{opt.id}</div>
                        <div className="text-xs text-gray-400 mt-1 font-medium">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
              <p className="text-gray-400 font-medium leading-relaxed italic">"연주하며 느끼시는 작은 불편함들을 들려주세요."</p>

              <div className="space-y-10">
                <div>
                  <label className="block text-sm font-bold text-salty-navy mb-4">음정이나 컨트롤에서 개선하고 싶은 부분이 있으신가요? (중복 선택)</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['고음이 잘 안 걸려요', '저음이 잘 안 걸려요', '음정이 자꾸 높아져요', '대체로 잘 맞는 편이에요', '기타'].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => toggleConcern(opt)}
                        className={`p-5 rounded-2xl border-2 font-bold transition-all text-sm ${config.concerns.includes(opt) ? 'border-salty-green bg-salty-green/5 text-salty-navy' : 'border-gray-50 text-gray-400 hover:border-gray-100'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-salty-navy mb-4">평소 연주하실 때의 습관이나 주법은 어떠신가요?</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['리드를 깨무는 편이에요', '리드를 꽤 짧게 무는 편이에요', '입술이 금방 지쳐요', '특별한 문제는 없어요', '기타'].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setConfig({...config, habits: opt})}
                        className={`p-5 rounded-2xl border-2 font-bold transition-all text-sm ${config.habits === opt ? 'border-salty-green bg-salty-green/5 text-salty-navy' : 'border-gray-50 text-gray-400 hover:border-gray-100'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
              <p className="text-gray-400 font-medium leading-relaxed italic">"이외에 제가 리드를 제작할 때 참고할 특별한 요청사항이 있으신가요?"</p>

              <textarea 
                className="w-full h-80 bg-gray-50 border-none rounded-[32px] p-10 focus:ring-4 focus:ring-salty-green/20 outline-none font-bold text-salty-navy text-lg placeholder:text-gray-300 resize-none transition-all shadow-inner"
                placeholder="예: 앙상블 합주를 앞두고 있어요. 부드러운 시작(피아니시모)이 잘 되었으면 좋겠습니다."
                value={config.additionalNotes}
                onChange={e => setConfig({...config, additionalNotes: e.target.value})}
              />
            </div>
          )}

          {step === 5 && result && (
            <div className="animate-in zoom-in-95 fade-in duration-1000 space-y-12">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 bg-salty-green/20 text-salty-navy px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Diagnosis Result
                </div>
                <h3 className="text-5xl font-black text-salty-navy tracking-tighter italic lowercase">Your Salty Prescription</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'Recommended Cane', val: result.cane },
                  { label: 'Recommended Shape', val: result.shape },
                  { label: 'Recommended Profile', val: result.profile }
                ].map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 flex flex-col items-center text-center hover:bg-white hover:shadow-xl transition-all group">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 group-hover:text-salty-green transition-colors">{item.label}</span>
                    <p className="text-xl font-black text-salty-navy tracking-tight">{item.val}</p>
                  </div>
                ))}
              </div>

              <div className="bg-salty-navy p-12 rounded-[50px] text-white space-y-10 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-salty-green opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
                
                <div>
                  <h4 className="flex items-center gap-3 text-salty-green font-black uppercase tracking-[0.3em] text-[10px] mb-6">
                    <MessageSquare className="w-4 h-4" /> Master's Commentary
                  </h4>
                  <p className="text-gray-300 leading-relaxed font-bold text-lg">{result.reason}</p>
                </div>

                <div className="pt-10 border-t border-white/10 italic">
                  <div className="flex items-center gap-2 text-salty-green mb-4">
                    <Heart className="w-4 h-4 fill-current" />
                    <span className="font-black text-[10px] uppercase tracking-[0.3em]">제작자의 약속</span>
                  </div>
                  <p className="text-base text-gray-400 leading-relaxed font-medium">
                    "저희와 소중한 인연을 맺어주셔서 고맙습니다. 정성껏 깎아 보내드린 리드를 충분히 즐겨보시고, 다음 주문 때 소중한 이야기들을 들려주세요. 전해주시는 피드백이 차곡차곡 쌓일수록, 솔티리드는 고객님의 입술과 호흡에 꼭 맞는 리드에 점점 더 가까워질 거예요."
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <button className="w-full py-6 bg-salty-green text-salty-navy rounded-3xl font-black text-2xl shadow-2xl hover:brightness-105 transition-all">
                  이 사양으로 주문하기
                </button>
                <button 
                  onClick={onBack}
                  className="w-full py-5 border-2 border-salty-navy text-salty-navy rounded-3xl font-black text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                >
                  <Home className="w-5 h-5" /> 홈으로 돌아가기
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Action Bar */}
        {step < 5 && (
          <div className="mt-20 pt-10 border-t border-gray-100 flex justify-between items-center">
            <button 
              onClick={handlePrev}
              disabled={step === 1}
              className={`flex items-center gap-2 font-black text-xs uppercase tracking-widest transition-all ${step === 1 ? 'opacity-0' : 'text-gray-300 hover:text-salty-navy'}`}
            >
              <ChevronLeft className="w-5 h-5" /> Previous
            </button>
            
            {step < 4 ? (
              <button 
                onClick={handleNext}
                className="bg-salty-navy text-white px-12 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-opacity-90 transition-all shadow-xl shadow-blue-900/10 text-lg"
              >
                Next Part <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                disabled={loading}
                className="bg-salty-green text-salty-navy px-16 py-6 rounded-2xl font-black text-xl flex items-center gap-3 hover:brightness-105 transition-all shadow-xl shadow-green-500/10"
              >
                {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <Wand2 className="w-7 h-7" />}
                {loading ? 'Analyzing...' : '진단 완료'}
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AIConsultant;

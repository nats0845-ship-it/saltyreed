
import React, { useState } from 'react';
import { 
  Loader2, 
  ChevronRight, 
  ChevronLeft, 
  Heart, 
  MessageSquare,
  Home,
  X,
  ThumbsUp,
  RotateCcw
} from 'lucide-react';
import { getFeedbackAnalysis } from '../services/geminiService';
import { FeedbackConfig } from '../types';

interface FeedbackSurveyProps {
  onBack: () => void;
}

const FeedbackSurvey: React.FC<FeedbackSurveyProps> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{profile: string, reason: string} | null>(null);
  const [finishedWithSuccess, setFinishedWithSuccess] = useState(false);
  
  const [config, setConfig] = useState<FeedbackConfig>({
    satisfaction: '',
    keepSameStyle: '',
    thicknessChange: '지금이 딱 좋아요',
    toneChange: '지금이 딱 좋아요',
    resistanceChange: '지금이 딱 좋아요',
    improvements: [],
    improvementsCustom: '',
    additionalNotes: ''
  });

  const handleNext = () => {
    // 분기 처리
    if (step === 1 && (config.satisfaction === '매우 만족' || config.satisfaction === '만족')) {
      setStep(2); // '동일 스타일 제작' 질문으로
    } else if (step === 2 && config.keepSameStyle === '예') {
      setFinishedWithSuccess(true);
      setStep(6); // 종료
    } else if (step === 1 && (config.satisfaction === '보통' || config.satisfaction === '아쉬움')) {
      setStep(3); // 상세 피드백으로 점프
    } else {
      setStep(s => s + 1);
    }
  };

  const handlePrev = () => {
    if (step === 3 && (config.satisfaction === '보통' || config.satisfaction === '아쉬움')) {
      setStep(1);
    } else {
      setStep(s => s - 1);
    }
  };

  const toggleImprovement = (val: string) => {
    setConfig(prev => ({
      ...prev,
      improvements: prev.improvements.includes(val) 
        ? prev.improvements.filter(c => c !== val) 
        : [...prev.improvements, val]
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await getFeedbackAnalysis(config);
      setResult(res);
      setStep(6);
    } catch (error) {
      console.error(error);
      alert("분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={onBack} className="text-gray-400 hover:text-salty-navy flex items-center gap-2 font-bold text-sm transition-all">
            <X className="w-5 h-5" /> 닫기
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-salty-navy rounded-full" />
            <span className="font-black text-salty-navy lowercase tracking-tighter">saltyreed feedback</span>
          </div>
          <div className="text-[10px] font-black text-salty-green uppercase tracking-widest">Feedback & Reorder</div>
        </div>
      </div>

      <main className="pt-32 pb-24 max-w-2xl mx-auto px-6">
        {step < 6 && (
          <div className="mb-12">
            <div className="flex justify-between items-end mb-4">
              <div>
                <span className="text-[10px] font-black text-salty-green uppercase tracking-[0.3em] block mb-1">Feedback Flow</span>
                <h2 className="text-3xl font-black text-salty-navy tracking-tight italic">
                  {step === 1 && "리드 만족도 확인"}
                  {step === 2 && "상세 피드백 여부 확인"}
                  {step === 3 && "상세 피드백 (반응/음색/저항)"}
                  {step === 4 && "보완하고 싶은 디테일"}
                  {step === 5 && "제작자에게 전하는 메시지"}
                </h2>
              </div>
              <span className="text-xs font-black text-gray-300">{step}/5</span>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-salty-navy transition-all duration-700 ease-out"
                style={{ width: `${(step/5)*100}%` }}
              />
            </div>
          </div>
        )}

        <div className="min-h-[400px]">
          {step === 1 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
              <p className="text-gray-400 font-medium leading-relaxed italic">"솔티리드와 함께한 첫 연주는 어떠셨나요? 소중한 의견을 들려주세요."</p>
              
              <div>
                <label className="block text-sm font-bold text-salty-navy mb-6">앞서 리드의 전반적인 만족도는 어떠셨나요?</label>
                <div className="grid grid-cols-2 gap-3">
                  {['매우 만족', '만족', '보통', '아쉬움'].map(opt => (
                    <button 
                      key={opt}
                      onClick={() => setConfig({...config, satisfaction: opt})}
                      className={`py-6 rounded-2xl border-2 font-black transition-all text-lg ${config.satisfaction === opt ? 'border-salty-green bg-salty-green/5 text-salty-navy scale-[1.02]' : 'border-gray-50 text-gray-400 hover:border-gray-100'}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
              <div className="bg-salty-green/10 p-8 rounded-[32px] border border-salty-green/20">
                <p className="text-salty-navy font-bold text-lg leading-relaxed">
                  "첫 번째 리드와 동일한 스타일로 제작해 드릴까요?"
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {['예', '아니오'].map(opt => (
                  <button 
                    key={opt}
                    onClick={() => setConfig({...config, keepSameStyle: opt})}
                    className={`py-8 rounded-[32px] border-2 font-black transition-all text-2xl ${config.keepSameStyle === opt ? 'border-salty-navy bg-salty-navy text-white shadow-xl' : 'border-gray-100 text-gray-300'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-12 animate-in fade-in slide-in-from-right-4">
              <p className="text-gray-400 font-medium leading-relaxed italic">"더 나은 두 번째 리드를 위해 첫 리드 대비 조정하고 싶은 사항을 알려주세요."</p>

              <div className="space-y-10">
                {/* 반응성 */}
                <div>
                  <label className="block text-sm font-black text-salty-navy mb-4 uppercase tracking-widest">[반응성] 리드의 두께나 반응은 어떠셨나요?</label>
                  <div className="space-y-2">
                    {[
                      '지금이 딱 좋아요',
                      '조금 더 얇게 깎아주세요 (더 빠른 반응을 원해요)',
                      '조금 더 두껍게 남겨주세요 (더 묵직한 힘을 원해요)'
                    ].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setConfig({...config, thicknessChange: opt})}
                        className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-bold ${config.thicknessChange === opt ? 'border-salty-green bg-salty-green/5 text-salty-navy' : 'border-gray-50 text-gray-400'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 음색 */}
                <div>
                  <label className="block text-sm font-black text-salty-navy mb-4 uppercase tracking-widest">[음색] 소리의 색깔은 어떠셨나요?</label>
                  <div className="space-y-2">
                    {[
                      '지금이 딱 좋아요',
                      '조금 더 밝아졌으면 좋겠어요',
                      '조금 더 어둡고 깊어졌으면 좋겠어요'
                    ].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setConfig({...config, toneChange: opt})}
                        className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-bold ${config.toneChange === opt ? 'border-salty-green bg-salty-green/5 text-salty-navy' : 'border-gray-50 text-gray-400'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 저항감 */}
                <div>
                  <label className="block text-sm font-black text-salty-navy mb-4 uppercase tracking-widest">[저항감] 불었을 때 호흡의 편안함은 어떠셨나요?</label>
                  <div className="space-y-2">
                    {[
                      '지금이 딱 좋아요',
                      '조금 더 시원하게 빠졌으면 좋겠어요',
                      '조금 더 든든하게 받쳐주는 힘이 있으면 좋겠어요'
                    ].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setConfig({...config, resistanceChange: opt})}
                        className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-bold ${config.resistanceChange === opt ? 'border-salty-green bg-salty-green/5 text-salty-navy' : 'border-gray-50 text-gray-400'}`}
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
              <p className="text-gray-400 font-medium leading-relaxed italic">"첫 번째 리드를 사용하며 보완이 필요하다고 느낀 점을 선택해주세요."</p>

              <div className="grid grid-cols-1 gap-3">
                {[
                  '고음 음정이 조금 더 안정적이었으면 해요',
                  '저음 반응이 조금 더 부드러웠으면 해요',
                  '리드가 자꾸 붙어서 불편해요 (입을 조금 더 열어주세요)',
                  '리드의 오픈이 너무 커서 불기 힘들어요 (입을 조금 더 닫아주세요)',
                  '기타'
                ].map(opt => (
                  <button 
                    key={opt}
                    onClick={() => toggleImprovement(opt)}
                    className={`p-6 rounded-2xl border-2 font-bold text-left transition-all ${config.improvements.includes(opt) ? 'border-salty-navy bg-salty-navy text-white' : 'border-gray-50 text-gray-400 hover:border-gray-100'}`}
                  >
                    {opt}
                  </button>
                ))}
                {config.improvements.includes('기타') && (
                  <input 
                    type="text" 
                    placeholder="보완하고 싶은 점을 직접 입력해주세요."
                    className="w-full bg-gray-50 border-b-2 border-salty-navy p-5 outline-none font-bold text-salty-navy animate-in slide-in-from-top-2 rounded-xl mt-2"
                    value={config.improvementsCustom}
                    onChange={e => setConfig({...config, improvementsCustom: e.target.value})}
                  />
                )}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4">
              <p className="text-gray-400 font-medium leading-relaxed italic">"이번 리드를 준비하며 제가 특히 신경 써야 할 부분이 있을까요?"</p>

              <textarea 
                className="w-full h-80 bg-gray-50 border-none rounded-[32px] p-10 focus:ring-4 focus:ring-salty-navy/10 outline-none font-bold text-salty-navy text-lg placeholder:text-gray-300 resize-none transition-all"
                placeholder="예: '이번에는 큰 홀에서 연주할 예정이라 소리가 더 잘 뻗어 나갔으면 좋겠어요', '첫 리드보다 팁 부분만 아주 살짝 더 얇게 해주세요' 등"
                value={config.additionalNotes}
                onChange={e => setConfig({...config, additionalNotes: e.target.value})}
              />
            </div>
          )}

          {step === 6 && (
            <div className="animate-in zoom-in-95 fade-in duration-1000 space-y-12">
              {finishedWithSuccess ? (
                <div className="text-center space-y-10 py-12">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-salty-green rounded-full shadow-2xl shadow-green-200">
                    <ThumbsUp className="w-12 h-12 text-salty-navy" />
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-4xl font-black text-salty-navy tracking-tight leading-tight">
                      감사합니다!<br/>
                      고객님의 소중한 데이터를 바탕으로<br/>
                      정성껏 제작하여 보내드리겠습니다.
                    </h3>
                  </div>
                  <button onClick={onBack} className="bg-salty-navy text-white px-12 py-6 rounded-3xl font-black text-xl hover:bg-opacity-90 transition-all shadow-xl">
                    결제 페이지로 이동하기
                  </button>
                </div>
              ) : result && (
                <div className="space-y-12">
                  <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 bg-salty-green/20 text-salty-navy px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                      Feedback Analysis
                    </div>
                    <h3 className="text-5xl font-black text-salty-navy tracking-tighter italic lowercase">Improved Saltiness</h3>
                  </div>

                  <div className="bg-gray-50 p-10 rounded-[40px] border border-gray-100 text-center space-y-4">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Next Production Spec</span>
                    <p className="text-2xl font-black text-salty-navy tracking-tight leading-relaxed">{result.profile}</p>
                  </div>

                  <div className="bg-salty-navy p-12 rounded-[50px] text-white space-y-10 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-salty-green opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />
                    
                    <div>
                      <h4 className="flex items-center gap-3 text-salty-green font-black uppercase tracking-[0.3em] text-[10px] mb-6">
                        <MessageSquare className="w-4 h-4" /> Master's Analysis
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
          )}
        </div>

        {/* Action Bar */}
        {step < 6 && (
          <div className="mt-20 pt-10 border-t border-gray-100 flex justify-between items-center">
            <button 
              onClick={handlePrev}
              disabled={step === 1}
              className={`flex items-center gap-2 font-black text-xs uppercase tracking-widest transition-all ${step === 1 ? 'opacity-0' : 'text-gray-300 hover:text-salty-navy'}`}
            >
              <ChevronLeft className="w-5 h-5" /> Previous
            </button>
            
            {(step < 5 && !(step === 1 && (config.satisfaction === '보통' || config.satisfaction === '아쉬움')) && !(step === 2 && config.keepSameStyle === '예')) ? (
              <button 
                onClick={handleNext}
                disabled={step === 1 && !config.satisfaction}
                className="bg-salty-navy text-white px-12 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-opacity-90 transition-all shadow-xl shadow-blue-900/10 text-lg disabled:opacity-50"
              >
                Next Step <ChevronRight className="w-5 h-5" />
              </button>
            ) : (step === 1 && (config.satisfaction === '보통' || config.satisfaction === '아쉬움')) ? (
              <button 
                onClick={() => setStep(3)}
                className="bg-salty-navy text-white px-12 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-opacity-90 transition-all shadow-xl shadow-blue-900/10 text-lg"
              >
                상세 피드백 작성 <ChevronRight className="w-5 h-5" />
              </button>
            ) : (step === 2 && config.keepSameStyle === '예') ? (
              <button 
                onClick={() => {
                  setFinishedWithSuccess(true);
                  setStep(6);
                }}
                className="bg-salty-green text-salty-navy px-12 py-5 rounded-2xl font-black flex items-center gap-3 hover:brightness-105 transition-all shadow-xl shadow-green-500/10 text-lg"
              >
                재주문 확정 <ChevronRight className="w-5 h-5" />
              </button>
            ) : (step === 2 && config.keepSameStyle === '아니오') ? (
               <button 
                onClick={() => setStep(3)}
                className="bg-salty-navy text-white px-12 py-5 rounded-2xl font-black flex items-center gap-3 hover:bg-opacity-90 transition-all shadow-xl shadow-blue-900/10 text-lg"
              >
                수정 사항 입력 <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                disabled={loading}
                className="bg-salty-green text-salty-navy px-16 py-6 rounded-2xl font-black text-xl flex items-center gap-3 hover:brightness-105 transition-all shadow-xl shadow-green-500/10"
              >
                {loading ? <Loader2 className="animate-spin w-6 h-6" /> : <RotateCcw className="w-7 h-7" />}
                {loading ? 'Analyzing...' : '분석 및 재주문'}
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default FeedbackSurvey;

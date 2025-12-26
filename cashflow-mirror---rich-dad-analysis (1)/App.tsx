
import React, { useState, useEffect, useCallback } from 'react';
import { FinancialItem, StatementData, CashflowDirection } from './types';
import StatementCard from './components/StatementCard';
import { getFinancialInsight } from './services/geminiService';

const App: React.FC = () => {
  const [itemName, setItemName] = useState('Nhà trả góp');
  const [partnerName, setPartnerName] = useState('Ngân hàng');
  const [direction, setDirection] = useState<CashflowDirection>('negative');
  const [amount, setAmount] = useState(10000000);
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  // Derive statement data from state
  const getUserData = (): StatementData => {
    if (direction === 'negative') {
      return {
        income: 0,
        expense: amount,
        assets: [],
        liabilities: [itemName]
      };
    }
    return {
      income: amount,
      expense: 0,
      assets: [itemName],
      liabilities: []
    };
  };

  const getPartnerData = (): StatementData => {
    if (direction === 'negative') {
      return {
        income: amount,
        expense: 0,
        assets: [`Hợp đồng ${itemName}`],
        liabilities: []
      };
    }
    return {
      income: 0,
      expense: amount,
      assets: [],
      liabilities: [`Cam kết ${itemName}`]
    };
  };

  const handleAskGemini = async () => {
    setIsLoadingInsight(true);
    setInsight(null);
    const item: FinancialItem = {
      name: itemName,
      partner: partnerName,
      amount,
      direction
    };
    const result = await getFinancialInsight(item);
    setInsight(result || 'Không có phản hồi.');
    setIsLoadingInsight(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="text-center mb-10">
        <div className="inline-block bg-slate-900 text-white px-4 py-1 rounded-full text-xs font-bold mb-4 tracking-widest uppercase">
          Financial Education Tool
        </div>
        <h1 className="text-5xl font-black text-slate-900 mb-2 tracking-tighter">
          CASHFLOW <span className="text-blue-600 underline decoration-wavy underline-offset-8">MIRROR</span>
        </h1>
        <p className="text-slate-500 font-bold italic">"Tài sản bỏ tiền vào túi bạn. Tiêu sản lấy tiền ra khỏi túi bạn."</p>
      </header>

      {/* Input Section */}
      <section className="bg-white rounded-3xl shadow-2xl p-8 mb-12 border-4 border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-end">
          <div className="space-y-3">
            <label className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span> Hạng mục
            </label>
            <input 
              type="text" 
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-slate-900 outline-none transition-all font-bold text-slate-700"
              placeholder="VD: Căn hộ, Xe hơi..."
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span> Đối tác
            </label>
            <input 
              type="text" 
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-slate-900 outline-none transition-all font-bold text-slate-700"
              placeholder="VD: Ngân hàng..."
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span> Dòng tiền
            </label>
            <div className="relative">
              <select 
                value={direction}
                onChange={(e) => setDirection(e.target.value as CashflowDirection)}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-slate-900 outline-none appearance-none bg-white font-bold text-slate-700 cursor-pointer"
              >
                <option value="negative">Tiền đi ra (Chi phí)</option>
                <option value="positive">Tiền đi vào (Thu nhập)</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <i className="fa-solid fa-chevron-down"></i>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span> Số tiền (VNĐ)
            </label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-slate-900 outline-none transition-all font-bold text-slate-700"
            />
          </div>
        </div>
      </section>

      {/* Results Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-6 mb-12">
        <StatementCard 
          title="Statement của BẠN" 
          type="user" 
          data={getUserData()} 
          isAsset={direction === 'positive'}
        />
        
        <div className="flex lg:flex-col items-center justify-center gap-4 py-4">
          <div className="w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-2xl border-4 border-white transform hover:scale-110 transition-transform cursor-help" title="Dòng tiền đối ứng">
            <i className={`fa-solid ${direction === 'negative' ? 'fa-right-left' : 'fa-right-left'} text-2xl`}></i>
          </div>
          <div className="h-px w-12 lg:h-12 lg:w-px bg-slate-300"></div>
        </div>

        <StatementCard 
          title={`Statement của ${partnerName}`} 
          type="partner" 
          data={getPartnerData()} 
          isAsset={direction === 'negative'} // Đối tác có tài sản nếu mình có tiêu sản
        />
      </div>

      {/* Insight Section */}
      <section className="space-y-6">
        <div className="bg-slate-900 rounded-[2rem] p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-10 items-start">
            <div className="md:w-2/3">
              <h3 className="text-3xl font-black mb-6 flex items-center text-yellow-400">
                <i className="fa-solid fa-bolt mr-4"></i>
                BÀI HỌC TÀI CHÍNH
              </h3>
              
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                {direction === 'negative' ? (
                  <p>
                    Bạn đang sở hữu một <span className="text-red-400 font-black underline decoration-2 underline-offset-4">TIÊU SẢN</span>. 
                    Mũi tên đỏ trong sơ đồ cho thấy tiền đang chảy từ ô Tiêu sản của bạn, đi qua ô Chi phí và <span className="text-white font-bold">biến mất khỏi túi bạn</span> để chảy vào ô Thu nhập của {partnerName}.
                  </p>
                ) : (
                  <p>
                    Chúc mừng! Bạn đang sở hữu một <span className="text-green-400 font-black underline decoration-2 underline-offset-4">TÀI SẢN</span> thực sự. 
                    Mũi tên xanh cho thấy tiền đang tự động chảy từ ô Tài sản vào ô Thu nhập, giúp bạn tiến gần hơn tới <span className="text-white font-bold">Tự do tài chính</span>.
                  </p>
                )}
                
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 italic">
                  "Người giàu tập trung vào cột Tài sản, trong khi người nghèo và trung lưu tập trung vào cột Thu nhập (lương) nhưng lại để tiền chảy hết ra cột Chi phí thông qua Tiêu sản."
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button 
                  onClick={handleAskGemini}
                  disabled={isLoadingInsight}
                  className="px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black rounded-2xl flex items-center justify-center transition-all disabled:opacity-50 shadow-[0_8px_0_0_rgba(202,138,4,1)] active:shadow-none active:translate-y-1"
                >
                  {isLoadingInsight ? (
                    <><i className="fa-solid fa-circle-notch fa-spin mr-3"></i> ĐANG TƯ VẤN...</>
                  ) : (
                    <><i className="fa-solid fa-robot mr-3"></i> XEM CHIẾN LƯỢC TỪ AI</>
                  )}
                </button>
              </div>
            </div>

            <div className="md:w-1/3 flex flex-col gap-4">
               <div className="bg-white/10 p-6 rounded-2xl border border-white/20">
                  <h4 className="font-bold text-yellow-400 mb-2 uppercase text-xs tracking-widest">Ghi nhớ:</h4>
                  <ul className="text-sm space-y-3 text-slate-400">
                    <li className="flex items-start"><i className="fa-solid fa-check text-green-400 mt-1 mr-2"></i> Tài sản = Tiền vào túi</li>
                    <li className="flex items-start"><i className="fa-solid fa-xmark text-red-400 mt-1 mr-2"></i> Tiêu sản = Tiền ra khỏi túi</li>
                  </ul>
               </div>
            </div>
          </div>
        </div>

        {insight && (
          <div className="bg-white border-4 border-slate-900 rounded-[2rem] p-10 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h4 className="text-2xl font-black text-slate-900 mb-6 flex items-center uppercase tracking-tighter">
              <i className="fa-solid fa-brain mr-4 text-blue-600"></i>
              Góc nhìn chuyên gia Gemini
            </h4>
            <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-line leading-relaxed text-lg font-medium">
              {insight}
            </div>
          </div>
        )}
      </section>

      <footer className="mt-24 pt-10 border-t-2 border-slate-200 text-center text-slate-400 font-bold uppercase text-xs tracking-[0.2em]">
        <p>&copy; {new Date().getFullYear()} CASHFLOW MIRROR &bull; GIÁO DỤC TÀI CHÍNH KIYOSAKI</p>
      </footer>
    </div>
  );
};

export default App;

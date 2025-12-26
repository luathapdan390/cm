
import React from 'react';
import { StatementData } from '../types';

interface StatementCardProps {
  title: string;
  data: StatementData;
  type: 'user' | 'partner';
  isAsset: boolean; // Để xác định vẽ mũi tên nào
}

const StatementCard: React.FC<StatementCardProps> = ({ title, data, type, isAsset }) => {
  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const isUser = type === 'user';
  const accentColor = isUser ? 'border-slate-800' : 'border-slate-400';

  // SVG Path cho mũi tên
  // Tọa độ giả định trong khung 400x400
  // Ô Thu nhập: Top-Left (0,0 to 200,150)
  // Ô Chi phí: Top-Right (200,0 to 400,150)
  // Ô Tài sản: Bottom-Left (0,150 to 200,350)
  // Ô Tiêu sản: Bottom-Right (200,150 to 400,350)

  return (
    <div className={`flex-1 min-w-[340px] bg-white rounded-2xl shadow-2xl p-6 border-2 ${accentColor} transition-all relative overflow-hidden`}>
      <h3 className="text-center font-black text-lg mb-6 uppercase tracking-widest text-slate-800 border-b-2 border-slate-100 pb-2">
        {title}
      </h3>

      <div className="relative aspect-square w-full border-4 border-slate-900 bg-white">
        {/* Lưới 4 ô */}
        <div className="absolute inset-0 grid grid-rows-2 grid-cols-2">
          {/* Ô 1: Thu nhập */}
          <div className="border-r-2 border-b-2 border-slate-900 p-3 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Thu nhập</span>
            <span className={`text-sm font-black ${data.income > 0 ? 'text-green-600' : 'text-slate-300'}`}>
              {data.income > 0 ? formatMoney(data.income) : '---'}
            </span>
          </div>
          
          {/* Ô 2: Chi phí */}
          <div className="border-b-2 border-slate-900 p-3 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-1">Chi phí</span>
            <span className={`text-sm font-black ${data.expense > 0 ? 'text-red-600' : 'text-slate-300'}`}>
              {data.expense > 0 ? formatMoney(data.expense) : '---'}
            </span>
          </div>

          {/* Ô 3: Tài sản */}
          <div className="border-r-2 border-slate-900 p-3 flex flex-col items-center justify-start text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-2">Tài sản</span>
            {data.assets.map((a, i) => (
              <div key={i} className="text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200 w-full truncate mb-1">
                {a}
              </div>
            ))}
          </div>

          {/* Ô 4: Tiêu sản */}
          <div className="p-3 flex flex-col items-center justify-start text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase mb-2">Tiêu sản</span>
            {data.liabilities.map((l, i) => (
              <div key={i} className="text-[11px] font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200 w-full truncate mb-1">
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* Lớp vẽ mũi tên SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
          <defs>
            <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
            </marker>
            <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="10 0, 0 3.5, 10 7" fill="#22c55e" />
            </marker>
          </defs>

          {/* Mũi tên Tiêu sản -> Chi phí -> Ra ngoài */}
          {!isAsset && (isUser ? data.expense > 0 : data.income > 0) && (
             <g>
                <path 
                  d="M 75,75 Q 75,25 95,25" 
                  stroke="#ef4444" 
                  strokeWidth="3" 
                  fill="none" 
                  markerEnd="url(#arrowhead-red)"
                  className="animate-[dash_2s_linear_infinite]"
                  style={{ strokeDasharray: '5,5' }}
                />
                <circle cx="75" cy="75" r="3" fill="#ef4444" />
             </g>
          )}

          {/* Mũi tên Tài sản -> Thu nhập */}
          {isAsset && (isUser ? data.income > 0 : data.expense > 0) && (
            <g>
               <path 
                d="M 25,75 Q 25,25 45,25" 
                stroke="#22c55e" 
                strokeWidth="3" 
                fill="none" 
                markerEnd="url(#arrowhead-green)"
                className="animate-[dash_2s_linear_infinite]"
                style={{ strokeDasharray: '5,5' }}
              />
              <circle cx="25" cy="75" r="3" fill="#22c55e" />
            </g>
          )}
        </svg>
      </div>

      <div className="mt-4 text-center">
        <p className="text-[11px] text-slate-400 font-medium italic">
          {isAsset ? "Dòng tiền của Người Giàu" : "Dòng tiền của Người Nghèo/Trung lưu"}
        </p>
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -10;
          }
        }
      `}</style>
    </div>
  );
};

export default StatementCard;


import React from 'react';
import { CarInfo } from '../types';

interface RecognitionResultModalProps {
  car: CarInfo | null;
  onClose: () => void;
  isLoading: boolean;
}

const RecognitionResultModal: React.FC<RecognitionResultModalProps> = ({ car, onClose, isLoading }) => {
  if (!car && !isLoading) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-[430px] bg-white dark:bg-background-dark rounded-t-3xl sm:rounded-3xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full sm:hidden" />
        
        {isLoading ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-4">
            <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-medium">AI 正在深度解析中...</p>
          </div>
        ) : car && (
          <div className="flex flex-col">
            <div className="h-64 relative">
              <img src={car.imageUrl} alt={car.model} className="w-full h-full object-cover" />
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 size-10 rounded-full bg-black/20 backdrop-blur-md text-white flex items-center justify-center"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h2 className="text-2xl font-black text-white">{car.brand} {car.model}</h2>
                <p className="text-white/80">{car.year} 款 • {car.location || '未知位置'}</p>
              </div>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
              <div>
                <h3 className="text-lg font-bold mb-2">车型详情</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{car.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">加速 (0-100)</p>
                  <p className="text-xl font-black text-primary">{car.specs.acceleration}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">最高时速</p>
                  <p className="text-xl font-black text-primary">{car.specs.topSpeed}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">动力总成</p>
                  <p className="text-sm font-bold text-gray-700 dark:text-gray-200">{car.specs.engine}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">最大功率</p>
                  <p className="text-sm font-bold text-gray-700 dark:text-gray-200">{car.specs.power}</p>
                </div>
              </div>

              <button 
                onClick={onClose}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all"
              >
                收藏该车型
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecognitionResultModal;

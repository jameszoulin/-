
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RecognitionResultModal from './components/RecognitionResultModal';
import { Tab, CarInfo } from './types';
import { FEATURED_CARS, INITIAL_RECOGNITIONS } from './constants';
import { identifyCar } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);
  const [recognitions, setRecognitions] = useState<CarInfo[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingRecognition, setLoadingRecognition] = useState(false);
  const [currentResult, setCurrentResult] = useState<CarInfo | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // PWA Install logic
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert("您的浏览器暂不支持直接安装，请手动在浏览器菜单选择‘添加到主屏幕’");
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  // Initialize from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('car_recognitions');
    if (saved) {
      setRecognitions(JSON.parse(saved));
    } else {
      setRecognitions(INITIAL_RECOGNITIONS);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (recognitions.length > 0) {
      localStorage.setItem('car_recognitions', JSON.stringify(recognitions));
    }
  }, [recognitions]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoadingRecognition(true);
    setIsModalOpen(true);
    setCurrentResult(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = (reader.result as string).split(',')[1];
      const result = await identifyCar(base64);
      
      if (result) {
        const newCar: CarInfo = {
          id: Date.now().toString(),
          brand: result.brand,
          model: result.model,
          year: result.year,
          description: result.description,
          imageUrl: reader.result as string,
          location: '识别点',
          timestamp: Date.now(),
          specs: {
            acceleration: result.acceleration || '--',
            topSpeed: result.topSpeed || '--',
            engine: result.engine || '--',
            power: result.power || '--'
          }
        };
        setCurrentResult(newCar);
        setRecognitions(prev => [newCar, ...prev].slice(0, 20));
      } else {
        alert("识别失败，请尝试更清晰的照片。");
        setIsModalOpen(false);
      }
      setLoadingRecognition(false);
    };
    reader.readAsDataURL(file);
  };

  const triggerCamera = () => {
    fileInputRef.current?.click();
  };

  const timeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 3600) return `${Math.floor(seconds / 60)} 分钟前`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} 小时前`;
    return `${Math.floor(seconds / 86400)} 天前`;
  };

  const renderHome = () => (
    <>
      <SearchBar />
      <div className="flex items-center justify-between px-6 pt-8 pb-3">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">精选名车</h2>
        <button className="text-gray-400 text-sm font-medium hover:text-primary transition-colors">查看全部</button>
      </div>
      
      <div className="flex overflow-x-auto hide-scrollbar gap-5 px-6 snap-x">
        {FEATURED_CARS.map(car => (
          <div key={car.id} className="flex-none w-[300px] snap-start">
            <div className="relative group cursor-pointer overflow-hidden rounded-3xl magazine-shadow transition-transform duration-500 active:scale-95">
              <div 
                className="w-full aspect-[4/5] bg-center bg-cover" 
                style={{ backgroundImage: `url(${car.imageUrl})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-white text-2xl font-bold mb-1">{car.name}</p>
                  <p className="text-white/70 text-sm font-light tracking-widest uppercase">{car.subtitle}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-6 pt-10 pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">最近识别</h2>
        <button className="text-gray-400 text-sm font-medium">历史记录</button>
      </div>

      <div className="px-6 space-y-4">
        {recognitions.map((car) => (
          <div 
            key={car.id} 
            onClick={() => { setCurrentResult(car); setIsModalOpen(true); }}
            className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm transition-all active:bg-gray-50 dark:active:bg-gray-700 cursor-pointer"
          >
            <div className="size-16 rounded-xl overflow-hidden bg-gray-100 shrink-0">
              <img alt={car.model} className="w-full h-full object-cover" src={car.imageUrl} />
            </div>
            <div className="ml-4 flex-1 overflow-hidden">
              <h3 className="font-bold text-base truncate">{car.brand} {car.model}</h3>
              <p className="text-xs text-gray-400 truncate">{timeAgo(car.timestamp)} • {car.location}</p>
            </div>
            <div className="size-8 flex items-center justify-center text-gray-300">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );

  const renderProfile = () => (
    <div className="px-6 py-4 space-y-8">
      <div className="flex flex-col items-center py-6">
        <div className="size-24 rounded-full overflow-hidden border-4 border-white shadow-xl mb-4">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKCyFT04pLNULbnhxtaJtjg7T4l4Rzlxv4UdrLIIFUCbGic1bkGn2vR3ofVGwCEJCeQJRHK6AHB3oUgXkeZm_0GCu3i92N9jxtGdRRg-keQiLlEfeR0rHLqzdR4j5tlIpQFzQVs1hmVSlnjg3FEnyhljFWWYaiXxoFu_qwgg42Hne_B9F_Tq9FqabFsSIxEfGvu5n3Is9c99HquADeSjOnHaIYex2SaTWtgEPIZnWIyh2rDx8LzbtXfJAfn-F4SiKgOuT6tV4Iaq3T" className="w-full h-full object-cover" alt="Profile" />
        </div>
        <h3 className="text-xl font-black">爱车探索者</h3>
        <p className="text-gray-400 text-sm">已识别 24 款车型</p>
      </div>

      <div className="bg-primary/10 rounded-3xl p-6 border border-primary/20">
        <div className="flex items-start gap-4">
          <div className="size-12 bg-primary rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined">install_mobile</span>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-lg mb-1">获取安装包</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
              识车家支持 PWA 技术，您可以直接将本应用“安装”到手机桌面，获得和 App 一致的离线体验。
            </p>
            <button 
              onClick={handleInstallClick}
              className="w-full py-3 bg-primary text-white font-bold rounded-xl shadow-md active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">download</span>
              立即安装到桌面
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="font-bold text-gray-400 text-xs uppercase tracking-widest px-2 mb-2">通用设置</h4>
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl divide-y divide-gray-100 dark:divide-gray-700">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gray-400">notifications</span>
              <span className="font-medium">消息通知</span>
            </div>
            <div className="w-10 h-6 bg-primary rounded-full relative"><div className="absolute right-1 top-1 size-4 bg-white rounded-full shadow-sm"></div></div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gray-400">dark_mode</span>
              <span className="font-medium">深色模式</span>
            </div>
            <div className="text-gray-300"><span className="material-symbols-outlined">chevron_right</span></div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-[430px] mx-auto bg-white dark:bg-background-dark shadow-2xl pb-24">
      <Header />
      
      {activeTab === Tab.Home ? renderHome() : activeTab === Tab.Profile ? renderProfile() : (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-10 text-center">
          <span className="material-symbols-outlined text-[64px] mb-4">construction</span>
          <p className="font-bold">板块建设中</p>
          <p className="text-sm">敬请期待更多精彩内容</p>
        </div>
      )}

      {/* Camera Action Button - Only show on home */}
      {activeTab === Tab.Home && (
        <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-50">
          <button 
            onClick={triggerCamera}
            className="flex items-center gap-3 bg-primary text-white px-10 py-4 rounded-full shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">photo_camera</span>
            <span className="font-bold text-[15px] tracking-wide">拍照识别</span>
          </button>
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleFileUpload}
          />
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-[430px] h-24 bg-white/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 flex items-center justify-around px-4 pb-8 z-40">
        <button onClick={() => setActiveTab(Tab.Home)} className={`flex flex-col items-center justify-center gap-1 ${activeTab === Tab.Home ? 'text-primary' : 'text-gray-400'}`}>
          <span className={`material-symbols-outlined text-[26px] ${activeTab === Tab.Home ? 'fill-1' : ''}`}>home</span>
          <span className="text-[11px] font-bold">首页</span>
        </button>
        <button onClick={() => setActiveTab(Tab.Explore)} className={`flex flex-col items-center justify-center gap-1 ${activeTab === Tab.Explore ? 'text-primary' : 'text-gray-400'}`}>
          <span className={`material-symbols-outlined text-[26px] ${activeTab === Tab.Explore ? 'fill-1' : ''}`}>explore</span>
          <span className="text-[11px] font-medium">探索</span>
        </button>
        <div className="w-16 pointer-events-none" />
        <button onClick={() => setActiveTab(Tab.Favorite)} className={`flex flex-col items-center justify-center gap-1 ${activeTab === Tab.Favorite ? 'text-primary' : 'text-gray-400'}`}>
          <span className={`material-symbols-outlined text-[26px] ${activeTab === Tab.Favorite ? 'fill-1' : ''}`}>favorite</span>
          <span className="text-[11px] font-medium">收藏</span>
        </button>
        <button onClick={() => setActiveTab(Tab.Profile)} className={`flex flex-col items-center justify-center gap-1 ${activeTab === Tab.Profile ? 'text-primary' : 'text-gray-400'}`}>
          <span className={`material-symbols-outlined text-[26px] ${activeTab === Tab.Profile ? 'fill-1' : ''}`}>person</span>
          <span className="text-[11px] font-medium">我的</span>
        </button>
      </nav>

      <RecognitionResultModal 
        car={currentResult} 
        onClose={() => setIsModalOpen(false)} 
        isLoading={loadingRecognition} 
      />
    </div>
  );
};

export default App;

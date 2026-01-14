
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-6 pt-10 pb-4 bg-white dark:bg-background-dark sticky top-0 z-50">
      <button className="flex items-center justify-center size-10 rounded-full bg-gray-50 dark:bg-gray-800 active:scale-95 transition-transform">
        <span className="material-symbols-outlined text-[#0d181b] dark:text-white">menu</span>
      </button>
      <h1 className="text-xl font-black tracking-tight text-primary">识车家</h1>
      <div className="flex items-center justify-center size-10 rounded-full bg-gray-50 dark:bg-gray-800 overflow-hidden ring-2 ring-white shadow-sm">
        <img 
          alt="User" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKCyFT04pLNULbnhxtaJtjg7T4l4Rzlxv4UdrLIIFUCbGic1bkGn2vR3ofVGwCEJCeQJRHK6AHB3oUgXkeZm_0GCu3i92N9jxtGdRRg-keQiLlEfeR0rHLqzdR4j5tlIpQFzQVs1hmVSlnjg3FEnyhljFWWYaiXxoFu_qwgg42Hne_B9F_Tq9FqabFsSIxEfGvu5n3Is9c99HquADeSjOnHaIYex2SaTWtgEPIZnWIyh2rDx8LzbtXfJAfn-F4SiKgOuT6tV4Iaq3T" 
        />
      </div>
    </header>
  );
};

export default Header;

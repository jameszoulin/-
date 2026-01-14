
import React from 'react';

const SearchBar: React.FC = () => {
  return (
    <div className="px-6 py-2">
      <div className="flex h-14 w-full items-stretch rounded-2xl bg-gray-100 dark:bg-gray-800/50 border-none">
        <div className="flex items-center justify-center pl-4 text-gray-400">
          <span className="material-symbols-outlined text-[22px]">search</span>
        </div>
        <input 
          className="flex w-full min-w-0 flex-1 border-none bg-transparent px-3 text-[15px] font-normal focus:ring-0 placeholder:text-gray-400 dark:text-white" 
          placeholder="搜索感兴趣的车型" 
          type="text"
        />
        <div className="flex items-center pr-4 text-gray-400">
          <span className="material-symbols-outlined text-[22px]">tune</span>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;

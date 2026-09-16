import React from 'react';
import { WasteCategory, wasteData, WasteItem } from '../data/wasteData';

export type CategoryFilterType = 'All' | WasteCategory;

interface CategoryFilterProps {
  selectedCategory: CategoryFilterType;
  onSelectCategory: (cat: CategoryFilterType) => void;
  filteredItems: WasteItem[];
  onSelectItem: (item: WasteItem) => void;
  activeItemId?: string;
}

export const filterCategories: { label: CategoryFilterType; icon: string; count: number }[] = [
  { label: 'All', icon: '🌐', count: wasteData.length },
  { label: 'Wet', icon: '🍌', count: wasteData.filter((i) => i.category === 'Wet').length },
  { label: 'Dry', icon: '📄', count: wasteData.filter((i) => i.category === 'Dry').length },
  { label: 'Recyclable', icon: '🥤', count: wasteData.filter((i) => i.category === 'Recyclable').length },
  { label: 'E-Waste', icon: '🔌', count: wasteData.filter((i) => i.category === 'E-Waste').length },
  { label: 'Hazardous', icon: '🔋', count: wasteData.filter((i) => i.category === 'Hazardous').length },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  filteredItems,
  onSelectItem,
  activeItemId,
}) => {
  return (
    <section className="max-w-4xl mx-auto px-4 mb-10 relative z-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        {filterCategories.map((cat) => {
          const isActive = selectedCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              onClick={() => onSelectCategory(cat.label)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                isActive
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-[0_0_15px_rgba(74,222,128,0.3)] scale-105'
                  : 'bg-[#0b2413] hover:bg-[#0f321b] text-slate-200 border-emerald-800/60'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-emerald-950 text-emerald-200' : 'bg-emerald-950/80 text-emerald-400'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Items in Currently Filtered Category */}
      {selectedCategory !== 'All' && (
        <div className="bg-[#0b2413]/90 backdrop-blur-md border border-emerald-800/60 rounded-2xl p-5 mb-6 animate-in fade-in duration-200 shadow-lg">
          <div className="flex items-center justify-between mb-3 px-1">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {selectedCategory} Waste Items ({filteredItems.length})
            </h4>
            <span className="text-[11px] text-slate-400 font-medium">Click an item to view guide</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {filteredItems.map((item) => {
              const isSelectedItem = activeItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectItem(item)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelectedItem
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.3)]'
                      : 'bg-[#07190c] hover:bg-[#0e2a16] text-slate-200 border-emerald-800/50 shadow-xs'
                  }`}
                >
                  <span className="text-lg flex-shrink-0">{item.icon}</span>
                  <span className="text-xs font-semibold truncate">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

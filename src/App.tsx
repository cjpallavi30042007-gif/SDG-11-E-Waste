import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SearchSection } from './components/SearchSection';
import { CategoryFilter, CategoryFilterType } from './components/CategoryFilter';
import { ResultArea } from './components/ResultArea';
import { CategoryGrid } from './components/CategoryGrid';
import { HowItWorks } from './components/HowItWorks';
import { SdgImpactSection } from './components/SdgImpactSection';
import { WhySegregate } from './components/WhySegregate';
import { LearnByPlaying } from './components/LearnByPlaying';
import { DailyChallenge } from './components/DailyChallenge';
import { UserProgressSection } from './components/UserProgressSection';
import { Footer } from './components/Footer';
import { WasteItem } from './data/wasteData';
import {
  searchWasteItems,
  findItemByNameOrId,
  getItemsByCategory,
  getRecentSearches,
  addRecentSearch,
  clearRecentSearches
} from './utils/searchEngine';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>('All');
  const [selectedItem, setSelectedItem] = useState<WasteItem | undefined>(undefined);
  const [recentItems, setRecentItems] = useState<WasteItem[]>([]);

  // Load recent searches on initial mount
  useEffect(() => {
    setRecentItems(getRecentSearches());
  }, []);

  // Compute search results considering category filter
  const searchResults = searchWasteItems(searchTerm, selectedCategory);
  const itemsInCurrentCategory = getItemsByCategory(selectedCategory);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setSelectedItem(undefined);
    // Reset category filter to 'All' when actively typing so global search works seamlessly
    if (value.trim().length > 0 && selectedCategory !== 'All') {
      setSelectedCategory('All');
    }
  };

  const handleSelectItem = (item: WasteItem) => {
    setSearchTerm(item.name);
    setSelectedItem(item);
    addRecentSearch(item);
    setRecentItems(getRecentSearches());
    // Scroll to search area smoothly when item selected from another section
    const el = document.getElementById('search');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (cat: CategoryFilterType) => {
    setSelectedCategory(cat);
    
    if (cat !== 'All') {
      const itemsInCat = getItemsByCategory(cat);
      if (itemsInCat.length > 0) {
        if (!selectedItem || selectedItem.category !== cat) {
          const firstItem = itemsInCat[0];
          setSelectedItem(firstItem);
          setSearchTerm(firstItem.name);
          addRecentSearch(firstItem);
          setRecentItems(getRecentSearches());
        }
      }
    } else {
      if (!searchTerm) {
        setSelectedItem(undefined);
      }
    }
  };

  const handleSelectPopular = (itemLabel: string) => {
    const found = findItemByNameOrId(itemLabel);
    if (found) {
      setSearchTerm(found.name);
      setSelectedItem(found);
      setSelectedCategory('All');
      addRecentSearch(found);
      setRecentItems(getRecentSearches());
    } else {
      setSearchTerm(itemLabel);
      setSelectedItem(undefined);
    }
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSelectedItem(undefined);
    setSelectedCategory('All');
  };

  const handleClearRecentHistory = () => {
    clearRecentSearches();
    setRecentItems([]);
  };

  const handleNavigateToExplore = (category?: CategoryFilterType) => {
    if (category) {
      handleSelectCategory(category);
    }
    const el = document.getElementById('categories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#06150a] text-slate-100 relative overflow-hidden" id="home">
      {/* Ambient Glowing Green Spotlight matching the uploaded logo image */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-emerald-500/20 via-lime-500/10 to-transparent blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-[-10%] w-[700px] h-[450px] bg-emerald-600/15 blur-3xl rounded-full" />
      </div>

      {/* 1. Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {/* 2. Hero Section */}
        <HeroSection onNavigateToExplore={handleNavigateToExplore} />

        {/* 3. Search Area & Waste Checker Card */}
        <div id="search">
          <SearchSection
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            recentItems={recentItems}
            onSearchChange={handleSearchChange}
            onSelectItem={handleSelectItem}
            onSelectPopular={handleSelectPopular}
            onClearRecent={handleClearRecentHistory}
          />
        </div>

        {/* Category Filtering Pills & Items Grid */}
        <div id="categories">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            filteredItems={itemsInCurrentCategory}
            onSelectItem={handleSelectItem}
            activeItemId={selectedItem?.id}
          />
        </div>

        {/* 4. Result Area */}
        <ResultArea
          searchTerm={searchTerm || (selectedItem ? selectedItem.name : '')}
          selectedItem={selectedItem}
          searchResults={searchResults.matches}
          didYouMean={searchResults.didYouMean}
          onSelectSuggestion={handleSelectItem}
          onClearSearch={handleClearSearch}
        />

        {/* 5. Dynamic Category Overview & Dataset Counts */}
        <CategoryGrid onSelectItem={handleSelectItem} onSelectCategory={handleSelectCategory} />

        {/* 6. How It Works Steps */}
        <HowItWorks />

        {/* 7. SDG 11 Section: "Small actions. Smarter cities." */}
        <div id="sdg11">
          <SdgImpactSection onNavigateToExplore={handleNavigateToExplore} />
        </div>

        {/* 8. Why Segregate? */}
        <WhySegregate onNavigateToExplore={handleNavigateToExplore} />

        {/* 9. Interactive Games Section */}
        <LearnByPlaying onExploreGuide={handleNavigateToExplore} />

        {/* 10. Daily Eco Challenge */}
        <DailyChallenge onSelectItem={handleSelectItem} />

        {/* 11. User Eco Progress & Badges Dashboard */}
        <div id="achievements">
          <UserProgressSection />
        </div>
      </main>

      {/* 12. Footer */}
      <Footer />
    </div>
  );
}

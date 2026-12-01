import { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { AmbientBackground } from './components/AmbientBackground';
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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-[#06150a] text-slate-100 relative overflow-hidden" id="home">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-lime-300 to-teal-400 origin-left z-[60] shadow-[0_0_12px_rgba(74,222,128,0.8)] pointer-events-none"
      />

      {/* Ambient Living Background with Aurora, Orbital Rings, Grid & Particles */}
      <AmbientBackground />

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
    </MotionConfig>
  );
}

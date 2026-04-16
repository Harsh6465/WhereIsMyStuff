import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { Layout } from '../components/Layout';
import { ItemCard } from '../components/ItemCard';
import { db, LostItem, FoundItem } from '../utils/database';
import { BlurText } from '../components/BlurText';

type TabType = 'all' | 'lost' | 'found';

const CATEGORIES = ['All Categories', 'Electronics', 'Clothing', 'Books & Notes', 'Keys', 'Wallet/Purse', 'ID/Cards', 'Jewelry', 'Bag/Backpack', 'Sports Equipment', 'Other'];
const LOCATIONS = ['All Locations', 'Library', 'Cafeteria', 'Science Building', 'Admin Block', 'Gym', 'Parking Lot', 'Dorm / Hostel', 'Sports Field', 'Lecture Hall', 'Other'];

type AllItem = (LostItem | FoundItem) & { type: 'lost' | 'found' };

export function BrowseItems() {
  const [tab, setTab] = useState<TabType>('all');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [location, setLocation] = useState('All Locations');
  const [showFilters, setShowFilters] = useState(false);

  const allItems = useMemo<AllItem[]>(() => {
    const lost = db.getLostItems().map(i => ({ ...i, type: 'lost' as const }));
    const found = db.getFoundItems().map(i => ({ ...i, type: 'found' as const }));
    return [...lost, ...found].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, []);

  const filtered = useMemo(() => {
    return allItems.filter(item => {
      if (tab === 'lost' && item.type !== 'lost') return false;
      if (tab === 'found' && item.type !== 'found') return false;
      if (search && !item.title.toLowerCase().includes(search.toLowerCase()) && !item.description?.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== 'All Categories' && (item as LostItem).category !== category) return false;
      if (location !== 'All Locations' && item.location !== location) return false;
      return true;
    });
  }, [allItems, tab, search, category, location]);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 p-8 rounded-3xl bg-gradient-to-br from-black via-[#240046] to-[#3c096c] text-white relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#9d4edd]/10 to-[#f472b6]/10" />
          <div className="relative z-10">
            <BlurText
              text="Browse Items"
              delay={100}
              animateBy="words"
              direction="top"
              stepDuration={0.35}
              className="text-4xl lg:text-5xl font-bold mb-3"
            />
            <BlurText
              text="Search through all reported lost and found items on campus. Help your community reunite with belongings!"
              delay={80}
              animateBy="words"
              direction="top"
              stepDuration={0.25}
              className="text-lg text-gray-300 max-w-2xl"
            />
          </div>
        </div>

        {/* Search + Filter Bar */}
        <div className="mb-6 space-y-4">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9d4edd]" size={18} />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search items by name or description..."
                className="w-full pl-12 pr-4 py-3 border-2 border-[#9d4edd]/30 rounded-xl bg-black/40 text-white placeholder-gray-500 focus:outline-none focus:border-[#9d4edd] focus:ring-2 focus:ring-[#9d4edd]/30 transition-all backdrop-blur-sm"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all backdrop-blur-sm ${showFilters ? 'bg-gradient-to-r from-[#9d4edd] to-[#f472b6] text-white border-2 border-[#9d4edd]' : 'bg-black/40 border-2 border-[#9d4edd]/30 text-[#e4c1f9] hover:border-[#9d4edd]/60 hover:bg-black/60'}`}
            >
              <Filter size={18} />
              <span className="hidden sm:inline">Filters</span>
              <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="grid sm:grid-cols-2 gap-4 p-4 bg-black/40 backdrop-blur-md rounded-2xl border-2 border-[#9d4edd]/30">
              <div>
                <label className="block text-xs font-bold text-[#e4c1f9] mb-2 uppercase tracking-wide">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-[#9d4edd]/30 rounded-xl bg-black/60 text-white text-sm focus:outline-none focus:border-[#9d4edd] focus:ring-2 focus:ring-[#9d4edd]/30 backdrop-blur-sm transition-all"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#e4c1f9] mb-2 uppercase tracking-wide">Location</label>
                <select
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-[#9d4edd]/30 rounded-xl bg-black/60 text-white text-sm focus:outline-none focus:border-[#9d4edd] focus:ring-2 focus:ring-[#9d4edd]/30 backdrop-blur-sm transition-all"
                >
                  {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-black/40 backdrop-blur-sm p-1 rounded-xl w-fit border border-[#9d4edd]/20">
          {(['all', 'lost', 'found'] as TabType[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-bold transition-all capitalize ${tab === t ? 'bg-gradient-to-r from-[#9d4edd] to-[#f472b6] text-white shadow-lg shadow-[#9d4edd]/30' : 'text-gray-400 hover:text-[#e4c1f9]'}`}
            >
              {t === 'all' ? 'All Items' : t === 'lost' ? '🔍 Lost' : '📦 Found'}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-400 mb-6">
          Showing <span className="text-[#e4c1f9] font-bold">{filtered.length}</span> item{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Items Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#9d4edd]/20 to-[#f472b6]/20 flex items-center justify-center border-2 border-[#9d4edd]/30">
              <Search size={32} className="text-[#9d4edd]" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No items found</h3>
            <p className="text-gray-400">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, index) => (
              <ItemCard
                key={`${item.type}-${item.id}`}
                item={{
                  id: item.id,
                  name: item.title,
                  description: item.description || '',
                  location: item.location,
                  date: new Date(item.createdAt).toLocaleDateString(),
                  image: item.image || '',
                  status: item.type,
                  postedBy: (item as any).postedBy || 'Anonymous',
                }}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

import React, { useState, useEffect } from 'react';
import { Search, Clock, Calendar,TrendingUp, Zap, Star, Eye, Heart, ArrowRight, Flame, Award, Users } from 'lucide-react';
import sampleAuctions from "./data/auctionsData";

const CountdownTimer = ({ targetTime, status }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const target = new Date(targetTime).getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        if (days > 0) {
          setTimeLeft(`${days}d ${hours}h ${minutes}m`);
        } else {
          setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
        }
      } else {
        setTimeLeft('Ended');
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetTime]);

  const getTimerStyle = () => {
    if (status === 'live') return 'bg-gradient-to-r from-red-600 via-rose-500 to-pink-600';
    if (status === 'upcoming') return 'bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600';
    return 'bg-gradient-to-r from-slate-600 to-slate-700';
  };

  return (
    <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${getTimerStyle()} text-white font-bold text-sm shadow-2xl shadow-black/20`}>
      <Clock size={16} className={status === 'live' ? 'animate-pulse' : ''} />
      <span className="tracking-wide">{timeLeft}</span>
    </div>
  );
};

const AuctionCard = ({ auction }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const getStatusBadge = () => {
    const badges = {
      scheduled: { bg: 'bg-gradient-to-r from-slate-600 to-slate-700', text: 'Scheduled' },
      upcoming: { bg: 'bg-gradient-to-r from-blue-600 to-indigo-700', text: 'Upcoming' },
      live: { bg: 'bg-gradient-to-r from-red-600 to-rose-700', text: 'Live', pulse: true },
      completed: { bg: 'bg-gradient-to-r from-emerald-600 to-green-700', text: 'Sold' }
    };
    return badges[auction.status];
  };

  const getTimerInfo = () => {
    if (auction.status === 'live') {
      return { label: 'Ends in', time: auction.endTime };
    } else if (auction.status === 'upcoming') {
      return { label: 'Starts in', time: auction.startTime };
    } else if (auction.status === 'scheduled') {
      return { label: 'Starts', time: auction.startTime };
    }
    return null;
  };

  const timerInfo = getTimerInfo();
  const priceIncrease = auction.currentBid - auction.basePrice;
  const percentIncrease = ((priceIncrease / auction.basePrice) * 100).toFixed(1);
  const badge = getStatusBadge();

  return (
    <div 
      className="group relative bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {auction.featured && (
        <div className="absolute top-4 left-4 z-30 flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
          <Award size={14} />
          FEATURED
        </div>
      )}

      <div className="relative overflow-hidden h-64">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
        <img 
          src={auction.image} 
          alt={auction.name}
          className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'scale-100'}`}
        />
        
        <div className={`absolute top-4 right-4 z-20 px-4 py-2 rounded-full text-xs font-bold uppercase text-white ${badge.bg} shadow-2xl ${badge.pulse ? 'animate-pulse' : ''}`}>
          {badge.text}
        </div>

        {auction.status === 'live' && (
          <div className="absolute top-4 left-4 z-30 flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg animate-pulse">
            <Flame size={14} className="animate-bounce" />
            LIVE NOW
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-center">
          <div className="flex gap-2">
            <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-semibold">
              <Eye size={14} />
              {auction.views.toLocaleString()}
            </div>
            <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-semibold">
              <Users size={14} />
              {auction.watchers}
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-slate-900 leading-snug flex-1 group-hover:text-blue-600 transition-colors">
            {auction.name}
          </h3>
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className="ml-3 text-slate-400 hover:text-red-500 transition-all duration-300 hover:scale-110"
          >
            <Heart size={22} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
        
        <p className="text-sm text-slate-600 mb-4 leading-relaxed line-clamp-2">
          {auction.description}
        </p>
        
        <div className="relative bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 rounded-2xl p-5 mb-4 border-2 border-emerald-200 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-200/30 to-transparent rounded-full blur-3xl"></div>
          <div className="relative">
            <div className="text-xs font-bold text-emerald-700 mb-1 uppercase tracking-wide">
              {auction.status === 'completed' ? 'Final Price' : 'Current Bid'}
            </div>
            <div className="flex items-baseline justify-between">
             <div className="text-3xl font-black text-emerald-600 tracking-tight">
                ₹{auction.currentBid.toLocaleString()}
              </div>

              {priceIncrease > 0 && auction.status !== 'completed' && (
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-lg">
                  <TrendingUp size={14} />
                  +{percentIncrease}%
                </div>
              )}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-slate-600">
                Base: <span className="font-bold text-slate-700">₹{auction.basePrice.toLocaleString()}</span>
              </span>
              {auction.bidCount && (
                <span className="text-emerald-700 font-semibold">
                  {auction.bidCount} bids
                </span>
              )}
            </div>
          </div>
        </div>

        {timerInfo && auction.status !== 'completed' && (
          <div className="mb-4">
            <div className="text-xs text-slate-500 mb-2 font-bold uppercase tracking-wider">
              {timerInfo.label}
            </div>
            <CountdownTimer targetTime={timerInfo.time} status={auction.status} />
          </div>
        )}

        {auction.status === 'completed' && (
          <div className="mb-4 flex items-center gap-2 text-sm text-slate-600 bg-slate-100 rounded-xl p-3">
            <Calendar size={16} />
            <span className="font-medium">Ended {new Date(auction.endTime).toLocaleDateString()}</span>
          </div>
        )}

        <button className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg text-white flex items-center justify-center gap-2 ${
          auction.status === 'live' 
            ? 'bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 hover:shadow-red-500/50' 
            : auction.status === 'upcoming'
            ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-blue-500/50'
            : auction.status === 'scheduled'
            ? 'bg-gradient-to-r from-slate-600 to-slate-700 hover:shadow-slate-500/50'
            : 'bg-gradient-to-r from-emerald-600 to-green-700 hover:shadow-emerald-500/50'
        }`}>
          {auction.status === 'live' ? (
            <>Place Bid <ArrowRight size={18} /></>
          ) : auction.status === 'upcoming' ? (
            <>Set Reminder <Clock size={18} /></>
          ) : auction.status === 'scheduled' ? (
            <>View Details <ArrowRight size={18} /></>
          ) : (
            <>View Results <TrendingUp size={18} /></>
          )}
        </button>
      </div>
    </div>
  );
};

const App = () => {
  const [auctions] = useState(sampleAuctions);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredAuctions = auctions.filter(auction => {
    const matchesSearch = auction.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'all' || auction.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const groupedAuctions = {
    scheduled: filteredAuctions.filter(a => a.status === 'scheduled'),
    upcoming: filteredAuctions.filter(a => a.status === 'upcoming'),
    live: filteredAuctions.filter(a => a.status === 'live'),
    completed: filteredAuctions.filter(a => a.status === 'completed')
  };

  const filterTabs = [
    { key: 'all', label: 'All', count: filteredAuctions.length, icon: Star, gradient: 'from-purple-600 to-pink-600' },
    { key: 'live', label: 'Live', count: groupedAuctions.live.length, icon: Flame, gradient: 'from-red-600 to-rose-600' },
    { key: 'upcoming', label: 'Upcoming', count: groupedAuctions.upcoming.length, icon: Clock, gradient: 'from-blue-600 to-indigo-600' },
    { key: 'scheduled', label: 'Scheduled', count: groupedAuctions.scheduled.length, icon: Calendar, gradient: 'from-slate-600 to-slate-700' },
    { key: 'completed', label: 'Completed', count: groupedAuctions.completed.length, icon: Award, gradient: 'from-emerald-600 to-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes slideInLeft {
          0% { transform: translateX(-50px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          0% { transform: translateX(50px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        @keyframes scaleIn {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out;
        }
        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out;
        }
      `}</style>
      {/* Ultra Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 opacity-90"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto py-16 px-4">
          <div className="text-center">
            <div className="inline-block mb-4">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20">
                <Zap size={20} className="text-yellow-300" />
                <span className="text-white font-bold text-sm tracking-wide">Premium Vehicle Marketplace</span>
              </div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-white mb-4 tracking-tight">
              <span className="inline-block animate-slideInLeft">Moto</span>
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 via-yellow-300 animate-shimmer animate-float">X</span>
              <span className="inline-block animate-slideInRight">change</span>
            </h1>
            <p className="text-2xl text-white/90 mb-8 font-light">Discover extraordinary vehicles at unbeatable prices</p>
            
            <div className="flex flex-wrap justify-center gap-8 mt-10">
              <div className="text-center backdrop-blur-sm bg-white/10 rounded-2xl px-8 py-4 border border-white/20">
                <div className="text-4xl font-black text-white mb-1">{auctions.length}</div>
                <div className="text-sm text-white/80 font-semibold uppercase tracking-wide">Total Auctions</div>
              </div>
              <div className="text-center backdrop-blur-sm bg-white/10 rounded-2xl px-8 py-4 border border-white/20">
                <div className="text-4xl font-black text-red-300 mb-1">{groupedAuctions.live.length}</div>
                <div className="text-sm text-white/80 font-semibold uppercase tracking-wide">Live Now</div>
              </div>
              <div className="text-center backdrop-blur-sm bg-white/10 rounded-2xl px-8 py-4 border border-white/20">
                <div className="text-4xl font-black text-blue-300 mb-1">{groupedAuctions.upcoming.length}</div>
                <div className="text-sm text-white/80 font-semibold uppercase tracking-wide">Starting Soon</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 mb-12 relative z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-slate-200">
          <div className="relative mb-6">
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400" size={24} />
            <input
              type="text"
              placeholder="Search vehicles by name, brand, or model..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-5 border-2 border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg bg-white transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {filterTabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-6 py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2.5 ${
                    activeFilter === tab.key
                      ? `bg-gradient-to-r ${tab.gradient} text-white shadow-xl transform scale-105`
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:shadow-md'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-black ${
                    activeFilter === tab.key ? 'bg-white/20' : 'bg-slate-200'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Auction Sections */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        {activeFilter === 'all' ? (
          <>
            {groupedAuctions.live.length > 0 && (
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-2 h-12 bg-gradient-to-b from-red-500 to-pink-500 rounded-full"></div>
                  <h2 className="text-4xl font-black text-white">Live Auctions</h2>
                  <Flame className="text-red-400 animate-bounce" size={32} />
                  <div className="flex-1 h-1 bg-gradient-to-r from-red-500/50 to-transparent rounded"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {groupedAuctions.live.map(auction => (
                    <AuctionCard key={auction.id} auction={auction} />
                  ))}
                </div>
              </div>
            )}

            {groupedAuctions.upcoming.length > 0 && (
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-2 h-12 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"></div>
                  <h2 className="text-4xl font-black text-white">Upcoming Auctions</h2>
                  <Clock className="text-blue-400" size={32} />
                  <div className="flex-1 h-1 bg-gradient-to-r from-blue-500/50 to-transparent rounded"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {groupedAuctions.upcoming.map(auction => (
                    <AuctionCard key={auction.id} auction={auction} />
                  ))}
                </div>
              </div>
            )}

            {groupedAuctions.scheduled.length > 0 && (
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-2 h-12 bg-gradient-to-b from-slate-400 to-slate-600 rounded-full"></div>
                  <h2 className="text-4xl font-black text-white">Scheduled Auctions</h2>
                  <Calendar className="text-slate-400" size={32} />
                  <div className="flex-1 h-1 bg-gradient-to-r from-slate-500/50 to-transparent rounded"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {groupedAuctions.scheduled.map(auction => (
                    <AuctionCard key={auction.id} auction={auction} />
                  ))}
                </div>
              </div>
            )}

            {groupedAuctions.completed.length > 0 && (
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-2 h-12 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full"></div>
                  <h2 className="text-4xl font-black text-white">Completed Auctions</h2>
                  <Award className="text-emerald-400" size={32} />
                  <div className="flex-1 h-1 bg-gradient-to-r from-emerald-500/50 to-transparent rounded"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {groupedAuctions.completed.map(auction => (
                    <AuctionCard key={auction.id} auction={auction} />
                  ))}
                </div>
              </div>
            )}

            {/* Empty State when viewing All but no auctions exist at all */}
            {groupedAuctions.live.length === 0 && 
             groupedAuctions.upcoming.length === 0 && 
             groupedAuctions.scheduled.length === 0 && 
             groupedAuctions.completed.length === 0 && 
             !searchTerm && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="md:col-span-2 lg:col-span-3 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center">
                  <div className="text-slate-300 mb-4">
                    <Calendar size={60} className="mx-auto" />
                  </div>
                  <p className="text-slate-600 text-xl font-bold mb-1">No auctions available yet</p>
                  <p className="text-slate-400 text-base">Check back soon for exciting vehicle auctions!</p>
                </div>
              </div>
            )}
          </>
        ) : (
          <div>
            {filteredAuctions.length > 0 ? (
              <>
                <h2 className="text-4xl font-black text-white mb-8 capitalize flex items-center gap-3">
                  {activeFilter} Auctions
                  <span className="text-2xl text-white/60">({filteredAuctions.length})</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredAuctions.map(auction => (
                    <AuctionCard key={auction.id} auction={auction} />
                  ))}
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="md:col-span-2 lg:col-span-3 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center">
                  <div className="text-slate-300 mb-4">
                    {activeFilter === 'live' && <Flame size={60} className="mx-auto" />}
                    {activeFilter === 'upcoming' && <Clock size={60} className="mx-auto" />}
                    {activeFilter === 'scheduled' && <Calendar size={60} className="mx-auto" />}
                    {activeFilter === 'completed' && <Award size={60} className="mx-auto" />}
                  </div>
                 <p className="text-slate-600 text-4xl md:text-5xl font-bold mb-3 tracking-wide">No {activeFilter} auctions found</p>




             <p className="text-slate-400 text-2xl md:text-3xl mb-6 tracking-wide">
  {searchTerm 
    ? `No ${activeFilter} auctions match your search "${searchTerm}". Please check your spelling, try different keywords, or explore other categories to see all available auctions.`
    : `There are currently no ${activeFilter} auctions available. Please try other search terms, check back later, or explore different categories to find auctions that interest you.`
  }
</p>

                  <button
                    onClick={() => {
                      setActiveFilter('all');
                      setSearchTerm('');
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-lg transition-all transform hover:scale-105"
                  >
                    View All Auctions
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Empty State for Search with No Results */}
        {filteredAuctions.length === 0 && activeFilter === 'all' && searchTerm && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <div className="md:col-span-2 lg:col-span-3 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center">
    <div className="text-slate-300 mb-4">
      <Search size={60} className="mx-auto" />
    </div>

    <p className="text-slate-600 text-4xl md:text-5xl font-bold mb-3 tracking-wide">
      No auctions match "{searchTerm}"
    </p>
    <p className="text-slate-400 text-2xl md:text-3xl mb-6 tracking-wide">
      Please check your spelling, try other search terms, or explore different categories to see all available options
    </p>

    <button
      onClick={() => setSearchTerm('')}
      className="px-8 py-4 text-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all"
    >
      Clear Search
    </button>
  </div>
</div>
        )}
      </div>
    </div>
  );
};

export default App;
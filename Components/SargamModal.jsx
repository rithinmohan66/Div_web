var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function SargamModal({ showSargam, setShowSargam }) {
  const modalRef = useRef();
  const shops = [
    {
      id: 1,
      name: "Dao Sajni",
      image: "./images/stn_instt/sargam/1.jpg",
      description: "Clothings"
    },
    {
      id: 2,
      name: "Eatopia",
      image: "./images/stn_instt/sargam/2.webp", // Placeholder, user to update
      description: "Food Court"
    },
  ];

  const [currentShopIndex, setCurrentShopIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const selectedShop = shops[currentShopIndex];

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowSargam(false);
      }
    };

    if (showSargam) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSargam, setShowSargam]);

  // Auto-change shops effect
  useEffect(() => {
    if (!isAutoPlay || !showSargam) return;

    const interval = setInterval(() => {
      setCurrentShopIndex((prevIndex) =>
        prevIndex < shops.length - 1 ? prevIndex + 1 : 0
      );
    }, 4000); // Change shop every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlay, showSargam, shops.length]);

  // Don't render anything if modal is not open
  if (!showSargam) {
    return null;
  }

  // Navigation functions
  const nextShop = () => {
    setIsAutoPlay(false);
    setCurrentShopIndex((prevIndex) =>
      prevIndex < shops.length - 1 ? prevIndex + 1 : 0
    );
  };

  const prevShop = () => {
    setIsAutoPlay(false);
    setCurrentShopIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : shops.length - 1
    );
  };

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      {/* Modal Content */}
      <div className="w-full max-w-6xl max-h-[90vh] bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 flex overflow-hidden relative" ref={modalRef}>
        {/* Global Close Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowSargam(false);
          }}
          className="absolute top-4 right-4 z-[100] w-12 h-12 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center text-4xl leading-none transition-all cursor-pointer shadow-2xl border border-white/20"
          aria-label="Close modal"
        >
          ×
        </button>

        {/* Left Sidebar */}
        <div className="w-80 bg-gradient-to-b from-gray-800 to-gray-900 border-r border-gray-700 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-emerald-900 to-emerald-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white uppercase">SARGAM</h1>
                <p className="text-emerald-200 text-sm">Complex Stores</p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Information</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">📞</span>
                <span>Sargam: <span className="font-mono">6427(NFS)</span></span>
              </div>
              <div className="flex items-start gap-2 mt-2">
                <span className="text-cyan-400">⌛</span>
                <div>
                  <span className="block">Complex Timings:</span>
                  <span className="font-mono block ml-4 text-xs">Morn: 0930hrs-1330hrs</span>
                  <span className="font-mono block ml-4 text-xs">Even: 1530hrs-1800hrs</span>
                  <span className="font-mono block ml-4 text-xs">Maint: Tuesday</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shop List */}
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider px-2">Featured Shops</h3>
            <div className="space-y-2">
              {shops.map((shop, index) => (
                <button
                  key={shop.id}
                  onClick={() => {
                    setCurrentShopIndex(index);
                    setIsAutoPlay(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${currentShopIndex === index
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg scale-[1.02]'
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/70 hover:text-white'
                    }`}
                >
                  <div className="font-semibold text-sm mb-0.5">{shop.name}</div>
                  <div className="text-[10px] opacity-70 line-clamp-1">{shop.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col relative bg-gray-950">
          {/* Main Display Area */}
          <div className="flex-1 relative flex flex-col">
            {/* Top Bar Overlay */}
            <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/80 to-transparent p-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">{selectedShop.name}</h2>
                  <p className="text-emerald-300 text-lg max-w-2xl font-medium">{selectedShop.description}</p>
                </div>
                <div className="w-12 h-12" /> {/* Spacer to keep layout consistent */}

              </div>
            </div>

            {/* Image Slider */}
            <div className="flex-1 relative overflow-hidden group">
              <img
                src={selectedShop.image}
                alt={selectedShop.name}
                className="w-full h-full object-cover transition-all duration-700"
                onError={(e) => { e.target.src = './images/mil.webp'; }}
              />

              {/* Image Gradient Overlays */}
              <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />

              {/* Navigation Arrows */}
              <div className="absolute inset-0 flex items-center justify-between px-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={prevShop} className="p-4 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={nextShop} className="p-4 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white transition-all transform hover:scale-110">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>

            {/* Bottom Status Bar */}
            <div className="bg-gray-900/90 backdrop-blur-md border-t border-gray-800 p-6 z-20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex gap-1.5 focus:outline-none">
                    {shops.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setCurrentShopIndex(idx); setIsAutoPlay(false); }}
                        className={`h-1.5 transition-all duration-300 rounded-full ${idx === currentShopIndex ? 'bg-emerald-500 w-12' : 'bg-gray-700 w-4 hover:bg-gray-600'}`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-xs font-mono tracking-widest uppercase">
                    Shop {currentShopIndex + 1} / {shops.length}
                  </span>
                </div>

                <button
                  onClick={toggleAutoPlay}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${isAutoPlay ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-gray-800 text-gray-500 border border-gray-700'}`}
                >
                  <div className={`w-2 h-2 rounded-full ${isAutoPlay ? 'bg-emerald-500 animate-pulse' : 'bg-gray-500'}`} />
                  {isAutoPlay ? 'AUTO-BROWSING ENABLED' : 'AUTO-BROWSING PAUSED'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

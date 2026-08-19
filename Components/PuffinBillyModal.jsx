var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function PuffinBillyModal({ showPuffinBilly, setShowPuffinBilly }) {
  const modalRef = useRef();

  const rooms = [
    {
      id: 1,
      name: "Locomotive Monument",
      images: [
        "./images/stn_instt/puffin_billy/1.webp",
        "./images/stn_instt/puffin_billy/2.webp",
        "./images/stn_instt/puffin_billy/3.webp",
        "./images/stn_instt/puffin_billy/4.webp",
      ],
      description: "A meticulously preserved heritage steam locomotive, 'Puffing Billy' stands as a proud monument to the region's historical railway legacy."
    },
  ];

  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Reset image index when room changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedRoom]);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowPuffinBilly(false);
      }
    };
    if (showPuffinBilly) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPuffinBilly, setShowPuffinBilly]);

  // Auto-change images
  useEffect(() => {
    if (!isAutoPlay || !showPuffinBilly) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev < selectedRoom.images.length - 1 ? prev + 1 : 0
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlay, selectedRoom, showPuffinBilly]);

  if (!showPuffinBilly) return null;

  const nextImage = () => {
    setIsAutoPlay(false);
    setCurrentImageIndex((prev) =>
      prev < selectedRoom.images.length - 1 ? prev + 1 : 0
    );
  };

  const prevImage = () => {
    setIsAutoPlay(false);
    setCurrentImageIndex((prev) =>
      prev > 0 ? prev - 1 : selectedRoom.images.length - 1
    );
  };

  const toggleAutoPlay = () => setIsAutoPlay(!isAutoPlay);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div
        className="w-full max-w-6xl max-h-[90vh] bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 flex overflow-hidden"
        ref={modalRef}
      >
        {/* Left Sidebar */}
        <div className="w-80 bg-gradient-to-b from-gray-800 to-gray-900 border-r border-gray-700 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center text-3xl">
                🚂
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Puffing Billy</h1>
                <p className="text-gray-300 text-sm">Steam Locomotive</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wider text-gray-400">Memorial Details</h3>
            <div className="space-y-3 text-gray-300 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-gray-400 text-lg">🏛️</span>
                <div>
                  <span className="block text-xs text-gray-400 mb-1">Monument Type</span>
                  <span className="text-white font-semibold">Heritage Steam Engine</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gray-400 text-lg">📜</span>
                <div>
                  <span className="block text-xs text-gray-400 mb-1">Significance</span>
                  <span className="text-white">A tribute to the iron horses that powered the development of the region.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gray-400 text-lg">📍</span>
                <div>
                  <span className="block text-xs text-gray-400">Location</span>
                  <span className="text-white">Dinjan Military Station</span>
                </div>
              </div>
            </div>
          </div>

          {/* Area List */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider px-2 text-gray-400">Explore</h3>
            <div className="space-y-2">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => {
                    setSelectedRoom(room);
                    setCurrentImageIndex(0);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${selectedRoom.id === room.id
                    ? 'bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-lg scale-105'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/70 hover:text-white'
                    }`}
                >
                  <div className="font-semibold text-sm mb-1">{room.name}</div>
                  <div className="text-xs opacity-75">{room.description}</div>
                  <div className="text-xs mt-1 text-amber-300">
                    {room.images.length} photo{room.images.length > 1 ? 's' : ''}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-8 py-6 shadow-lg relative">
            <button
              onClick={() => setShowPuffinBilly(false)}
              className="absolute top-1/2 -translate-y-1/2 right-4 w-10 h-10 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-xl transition-colors z-10"
            >
              ×
            </button>
            <h2 className="text-3xl font-bold text-white mb-1">{selectedRoom.name}</h2>
            <p className="text-gray-300">{selectedRoom.description}</p>
          </div>

          {/* Image Area */}
          <div
            className="flex-1 p-8 flex items-center justify-center bg-cover bg-center bg-black/70 backdrop-blur-sm"
            style={{ backgroundImage: "url('./images/mil.webp')", backgroundBlendMode: 'overlay' }}
          >
            <div
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-gray-700"
              style={{ aspectRatio: '16/9' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800" />

              <img
                src={selectedRoom.images[currentImageIndex]}
                alt={`${selectedRoom.name} - Image ${currentImageIndex + 1}`}
                className="relative w-full h-full object-cover transition-opacity duration-500"
                onError={(e) => { e.target.src = './images/mil.webp'; }}
              />

              {/* Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-white text-2xl font-bold mb-2">{selectedRoom.name}</h3>
                    <p className="text-gray-300">{selectedRoom.description}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                    <span className="text-white font-semibold text-sm">
                      {currentImageIndex + 1}/{selectedRoom.images.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Nav Arrows */}
              {selectedRoom.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                  >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="bg-gray-800 border-t border-gray-700 px-8 py-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="text-gray-400">
                  {selectedRoom.images.length > 1
                    ? "Use arrow buttons or thumbnail dots to navigate"
                    : "Single photo available for this outlet"}
                </div>
                {selectedRoom.images.length > 1 && (
                  <button
                    onClick={toggleAutoPlay}
                    className="flex items-center gap-2 text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg transition-colors"
                  >
                    <div className={`w-2 h-2 rounded-full ${isAutoPlay ? 'bg-blue-500' : 'bg-gray-400'}`} />
                    <span className="text-gray-300">{isAutoPlay ? 'Auto Play: ON' : 'Auto Play: OFF'}</span>
                  </button>
                )}
              </div>
              <div className="flex gap-2">
                {selectedRoom.images.map((_, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setIsAutoPlay(false);
                      setCurrentImageIndex(index);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${index === currentImageIndex ? 'bg-blue-500 w-8' : 'bg-gray-600 w-2'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

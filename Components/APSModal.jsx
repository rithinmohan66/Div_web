var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function APSModal({ showAPS, setShowAPS }) {
  const modalRef = useRef();
  const rooms = [
    {
      id: 1,
      name: "Army Public School",
      images: [
        "./images/stn_instt/aps/1.webp",
        "./images/stn_instt/aps/2.webp",


      ],
      description: "Educational institution for military families"
    }
  ];

  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true); // Auto-play state

  // Reset image index when room changes
  React.useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedRoom]);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowAPS(false);
      }
    };

    if (showAPS) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAPS, setShowAPS]);

  // Auto-change images effect
  useEffect(() => {
    if (!isAutoPlay || !showAPS) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex < selectedRoom.images.length - 1 ? prevIndex + 1 : 0
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [isAutoPlay, selectedRoom, showAPS]);

  // Don't render anything if modal is not open
  if (!showAPS) {
    return null;
  }

  // Function to go to next image
  const nextImage = () => {
    setIsAutoPlay(false); // Stop auto-play when user interacts
    setCurrentImageIndex((prevIndex) =>
      prevIndex < selectedRoom.images.length - 1 ? prevIndex + 1 : 0
    );
  };

  // Function to go to previous image
  const prevImage = () => {
    setIsAutoPlay(false); // Stop auto-play when user interacts
    setCurrentImageIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : selectedRoom.images.length - 1
    );
  };

  // Toggle auto-play
  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      {/* Modal Content */}
      <div className="w-full max-w-6xl max-h-[90vh] bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 flex overflow-hidden" ref={modalRef}>

        {/* Left Sidebar */}
        <div className="w-80 bg-gradient-to-b from-gray-800 to-gray-900 border-r border-gray-700 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-amber-900 to-amber-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">ARMY PUBLIC SCHOOL</h1>
                <p className="text-amber-200 text-sm">Educational Institution</p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Contact Us</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-amber-400">📞</span>
                <span>School: <span className="font-mono">2665</span></span>
              </div>
              <div className="flex items-start gap-2 mt-2">
                <span className="text-cyan-400">⌛</span>
                <div>
                  <span className="block">Timings:</span>
                  <span className="font-mono block ml-4">Morning: 0730hrs-1345hrs</span>
                  <span className="font-mono block ml-4">Holidays: Sundays & Gazetted</span>
                </div>
              </div>
            </div>
          </div>

          {/* Room List */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider px-2">Select Area</h3>
            <div className="space-y-2">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => {
                    setSelectedRoom(room);
                    setCurrentImageIndex(0);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${selectedRoom.id === room.id
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg scale-105'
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

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <div className="bg-gradient-to-r from-amber-900 to-amber-800 px-8 py-6 shadow-lg relative">
            {/* Close Button - Positioned at end of heading */}
            <button
              onClick={() => setShowAPS(false)}
              className="absolute top-2/4 -translate-y-1/2 right-4 w-10 h-10 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-xl transition-colors z-10"
            >
              ×
            </button>
            <h2 className="text-3xl font-bold text-white mb-1">{selectedRoom.name}</h2>
            <p className="text-amber-200">{selectedRoom.description}</p>
          </div>

          {/* Image Display Area */}
          <div className="flex-1 p-8 flex items-center justify-center bg-cover bg-center bg-black/70 backdrop-blur-sm" style={{ backgroundImage: "url('./images/mil.webp')", backgroundBlendMode: 'overlay' }}>
            <div className="relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-gray-700" style={{ aspectRatio: '16/9' }}>
              {/* Placeholder gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800"></div>

              {/* Image */}
              <img
                src={selectedRoom.images[currentImageIndex]}
                alt={`${selectedRoom.name} - Image ${currentImageIndex + 1}`}
                className="relative w-full h-full object-cover transition-opacity duration-500"
                onError={(e) => {
                  e.target.src = './images/mil.webp'; // Fallback to military background
                }}
              />

              {/* Overlay Info */}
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

              {/* Navigation Arrows - Only show if there are multiple images */}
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

          {/* Bottom Info Bar */}
          <div className="bg-gray-800 border-t border-gray-700 px-8 py-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="text-gray-400">
                  {selectedRoom.images.length > 1
                    ? "Use arrow buttons or thumbnail bar to navigate between photos"
                    : "Single photo available for this area"}
                </div>
                {selectedRoom.images.length > 1 && (
                  <button
                    onClick={toggleAutoPlay}
                    className="flex items-center gap-2 text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg transition-colors"
                  >
                    <div className={`w-2 h-2 rounded-full ${isAutoPlay ? 'bg-red-500' : 'bg-gray-400'}`}></div>
                    <span className="text-gray-300">{isAutoPlay ? 'Auto Play: ON' : 'Auto Play: OFF'}</span>
                  </button>
                )}
              </div>
              <div className="flex gap-2">
                {selectedRoom.images.map((_, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setIsAutoPlay(false); // Stop auto-play when user selects
                      setCurrentImageIndex(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${index === currentImageIndex ? 'bg-amber-500 w-8' : 'bg-gray-600'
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

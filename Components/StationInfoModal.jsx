var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function StationInfoModal({ showStationInfo, setShowStationInfo }) {
  const modalRef = useRef();
  const rooms = [
    {
      id: 1,
      name: "",
      images: [
        "./images/stn_instt/doi/1.webp",
      ],
    },

  ];

  const [selectedRoom, setSelectedRoom] = useState(rooms[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true); // Auto-play state

  // Responsive design useEffect
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    checkIsMobile();

    // Add event listener
    window.addEventListener('resize', checkIsMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowStationInfo(false);
      }
    };

    if (showStationInfo) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showStationInfo, setShowStationInfo]);

  // Reset image index when room changes
  React.useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedRoom]);

  // Auto-change images effect
  useEffect(() => {
    if (!isAutoPlay || !showStationInfo) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex < selectedRoom.images.length - 1 ? prevIndex + 1 : 0
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [isAutoPlay, selectedRoom, showStationInfo]);

  // Don't render anything if modal is not open
  if (!showStationInfo) {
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
      <div className={`w-full bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 flex overflow-hidden ${isMobile ? 'max-h-[95vh] flex-col' : 'max-w-6xl max-h-[90vh]'}`} ref={modalRef}>

        {/* Left Sidebar */}
        <div className={`bg-gradient-to-b from-gray-800 to-gray-900 border-r border-gray-700 flex flex-col shadow-2xl ${isMobile ? 'w-full border-r-0 border-b' : 'w-80'}`}>
          {/* Header */}
          <div className={`border-b border-gray-700 bg-gradient-to-r from-green-900 to-green-800 ${isMobile ? 'p-4' : 'p-6'}`}>
            <div className={`flex items-center gap-3 ${isMobile ? 'mb-1' : 'mb-2'}`}>
              <div className={`bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center ${isMobile ? 'w-10 h-10' : 'w-12 h-12'}`}>
                <svg className={`text-white ${isMobile ? 'w-5 h-5' : 'w-7 h-7'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
              </div>
              <div>
                <h1 className={`font-bold text-white ${isMobile ? 'text-xl' : 'text-2xl'}`}>DOI</h1>
                <p className={`text-green-200 ${isMobile ? 'text-xs' : 'text-sm'}`}>Station Facilities</p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className={isMobile ? 'p-4 border-b border-gray-700' : 'p-6 border-b border-gray-700'}>
            <h3 className={`text-white font-bold mb-3 uppercase tracking-wider ${isMobile ? 'text-xs' : 'text-sm'}`}>Contact Us</h3>
            <div className={`space-y-2 text-gray-300 ${isMobile ? 'text-xs' : 'text-sm'}`}>
              <div className="flex items-center gap-2">
                <span className="text-green-400">📞</span>
                <span>DOI: <span className="font-mono">6555</span></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">📱</span>
                <span>DOI Clk: <span className="font-mono">2156</span></span>
              </div>
              <div className="flex items-start gap-2 mt-2">
                <span className="text-cyan-400">⌛</span>
                <div>
                  <span className="block">Timings:</span>
                  <span className="font-mono block ml-4">Morning: 0600hrs-0800hrs</span>
                  <span className="font-mono block ml-4">Evening: 1600hrs-2000hrs</span>
                  <span className="font-mono block ml-4">Maint Day-Tue</span>
                </div>
              </div>
            </div>
          </div>

          {/* Room List */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => {
                    setSelectedRoom(room);
                    setCurrentImageIndex(0);
                  }}
                  className={`w-full text-left rounded-xl transition-all duration-300 ${selectedRoom.id === room.id
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/70 hover:text-white'
                    } ${isMobile ? 'px-3 py-2' : 'px-4 py-3'}`}
                >
                  <div className={`font-semibold mb-1 ${isMobile ? 'text-xs' : 'text-sm'}`}>{room.name}</div>
                  <div className={`opacity-75 ${isMobile ? 'text-xs' : 'text-xs'}`}>{room.description}</div>
                  <div className={`mt-1 text-green-300 ${isMobile ? 'text-xs' : 'text-xs'}`}>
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
          <div className={`bg-gradient-to-r from-green-900 to-green-800 shadow-lg relative ${isMobile ? 'px-4 py-3' : 'px-8 py-6'}`}>
            {/* Close Button - Positioned at end of heading */}
            <button
              onClick={() => setShowStationInfo(false)}
              className={`absolute bg-black hover:bg-gray-800 rounded-full flex items-center justify-center text-white font-bold transition-colors z-10 ${isMobile ? 'top-1/2 -translate-y-1/2 right-2 w-8 h-8 text-lg' : 'top-1/2 -translate-y-1/2 right-4 w-10 h-10 text-xl'}`}
            >
              ×
            </button>
            <h2 className={`font-bold text-white mb-1 ${isMobile ? 'text-xl' : 'text-3xl'}`}>{selectedRoom.name}</h2>
            <p className={`text-green-200 ${isMobile ? 'text-sm' : ''}`}>{selectedRoom.description}</p>
          </div>

          {/* Image Display Area */}
          <div className="flex-1 p-8 flex items-center justify-center bg-cover bg-center bg-black/70 backdrop-blur-sm" style={{ backgroundImage: "url('./images/mil.webp')", backgroundBlendMode: 'overlay' }}>
            <div className={`relative rounded-3xl overflow-hidden shadow-2xl border border-gray-700 ${isMobile ? 'w-full max-h-[400px]' : 'w-full max-w-4xl'}`} style={isMobile ? {} : { aspectRatio: '16/9' }}>
              {/* Placeholder gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800"></div>

              {/* Image */}
              <img
                src={selectedRoom.images[currentImageIndex]}
                alt={`${selectedRoom.name} - Image ${currentImageIndex + 1}`}
                className="relative w-full h-full object-cover transition-opacity duration-500"
                onError={(e) => {
                  // Create a fallback image or show error message
                  e.target.src = './images/mil.webp'; // Fallback to military background
                }}
              />

              {/* Overlay Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-8">
                <div className={`flex items-end justify-between ${isMobile ? 'flex-col gap-2' : ''}`}>
                  <div>
                    <h3 className={`font-bold text-white mb-2 ${isMobile ? 'text-lg' : 'text-2xl'}`}>{selectedRoom.name}</h3>
                    <p className={`text-gray-300 ${isMobile ? 'text-sm' : ''}`}>{selectedRoom.description}</p>
                  </div>
                  <div className={`bg-white/10 backdrop-blur-md rounded-xl border border-white/20 ${isMobile ? 'px-3 py-1' : 'px-4 py-2'}`}>
                    <span className={`font-semibold text-white ${isMobile ? 'text-xs' : 'text-sm'}`}>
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
                    className={`absolute bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${isMobile ? 'left-2 top-1/2 -translate-y-1/2 w-10 h-10' : 'left-4 top-1/2 -translate-y-1/2 w-12 h-12'}`}
                  >
                    <svg className={`text-white ${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button
                    onClick={nextImage}
                    className={`absolute bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${isMobile ? 'right-2 top-1/2 -translate-y-1/2 w-10 h-10' : 'right-4 top-1/2 -translate-y-1/2 w-12 h-12'}`}
                  >
                    <svg className={`text-white ${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Bottom Info Bar */}
          <div className={`bg-gray-800 border-t border-gray-700 ${isMobile ? 'px-4 py-3' : 'px-8 py-4'}`}>
            <div className={`flex items-center justify-between ${isMobile ? 'text-xs' : 'text-sm'}`}>
              <div className="flex items-center gap-4">
                <div className="text-gray-400">
                  {selectedRoom.images.length > 1
                    ? "Use arrow buttons or thumbnail bar to navigate between photos"
                    : "Single photo available for this facility"}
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
              <div className="flex gap-1">
                {selectedRoom.images.map((_, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setIsAutoPlay(false); // Stop auto-play when user selects
                      setCurrentImageIndex(index);
                    }}
                    className={`rounded-full transition-all cursor-pointer ${index === currentImageIndex ? 'bg-green-500' : 'bg-gray-600'
                      } ${isMobile ? 'w-1.5 h-1.5' : 'w-2 h-2'}`}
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

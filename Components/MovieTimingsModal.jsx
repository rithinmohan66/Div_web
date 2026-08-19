var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function MovieTimingsModal({ showTimings, setShowTimings, movieData }) {
  const modalRef = useRef();
  const [isMobile, setIsMobile] = useState(false);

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
        setShowTimings(false);
      }
    };

    if (showTimings) {
      document.addEventListener('mousedown', handleClickOutside);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      // Re-enable body scroll when modal is closed
      document.body.style.overflow = 'unset';
    };
  }, [showTimings, setShowTimings]);

  // Close modal with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.keyCode === 27) { // Escape key
        setShowTimings(false);
      }
    };

    if (showTimings) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showTimings, setShowTimings]);

  if (!showTimings) return null;

  // Use provided movie data (no fallback needed as it's always provided by wrapper)
  const data = movieData;

  // Helper function to render timing information
  const renderTiming = (day, timings) => {
    if (!timings) {
      return (
        <div className={`bg-red-50 rounded-lg text-center border border-red-100 ${isMobile ? 'p-2' : 'p-3'}`}>
          <div className="text-red-600 font-medium capitalize">{day}</div>
          <div className="text-red-800 font-bold">Closed</div>
        </div>
      );
    }

    return (
      <div className={`bg-purple-50 rounded-lg text-center border border-purple-100 ${isMobile ? 'p-2' : 'p-3'}`}>
        <div className="text-purple-600 font-medium capitalize">{day}</div>
        <div className="text-purple-800 font-bold">{timings.join(", ")}</div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className={`bg-white rounded-lg shadow-xl w-full overflow-y-auto ${isMobile ? 'max-h-[90vh] m-2' : 'max-w-6xl max-h-[99vh]'}`}
      >
        {/* Modal Header */}
        <div className={`border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50 ${isMobile ? 'p-4' : 'p-6'}`}>
          <div className={`flex items-center ${isMobile ? 'flex-col gap-3' : 'justify-between'}`}>
            <h3 className={`font-bold text-purple-800 ${isMobile ? 'text-xl' : 'text-3xl'}`}>{data.title}</h3>
            <div className={`flex items-center ${isMobile ? 'gap-2' : 'space-x-2'}`}>
              <span className={`bg-yellow-400 text-yellow-900 font-bold rounded-full ${isMobile ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1'}`}>
                ⭐ {data.rating} IMDb
              </span>
              <span className={`bg-purple-100 text-purple-700 rounded-full ${isMobile ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1'}`}>
                {data.additionalInfo?.certification || "U/A 13+"}
              </span>
              <button
                onClick={() => setShowTimings(false)}
                className={`text-gray-500 hover:text-gray-700 transition-colors ${isMobile ? 'ml-0' : 'ml-2'}`}
                aria-label="Close"
              >
                <svg className={`${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Modal Content */}
        <div className={isMobile ? 'p-3' : 'p-6'}>
          {/* Movie Info Grid */}
          <div className={`grid gap-6 mb-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'}`}>
            {/* Left: Movie Poster */}
            <div className={isMobile ? '' : 'lg:col-span-1'}>
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <img
                  src={data.poster}
                  alt={`${data.title} Poster`}
                  className="w-full h-auto object-cover"
                />
                <div className={`absolute ${isMobile ? 'top-2 right-2' : 'top-3 right-3'} bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded`}>
                  {data.language}
                </div>
              </div>

              {/* Quick Info */}
              <div className={`mt-6 space-y-4 ${isMobile ? 'text-sm' : ''}`}>
                <div className="flex justify-between">
                  <span className="text-gray-600">Genre:</span>
                  <span className="font-medium text-purple-700">{data.genre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{data.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Director:</span>
                  <span className="font-medium">{data.director}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Release:</span>
                  <span className="font-medium">{data.releaseDate}</span>
                </div>
              </div>
            </div>

            {/* Right: Details */}
            <div className={isMobile ? '' : 'lg:col-span-2 space-y-6'}>
              {/* Synopsis */}
              <div>
                <h4 className={`font-bold text-purple-700 mb-3 flex items-center ${isMobile ? 'text-lg' : 'text-2xl'}`}>
                  <svg className={`mr-2 ${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  Synopsis
                </h4>
                <p className={`text-gray-700 leading-relaxed ${isMobile ? 'text-base' : 'text-xl'}`}>
                  {data.synopsis}
                </p>
              </div>

              {/* Cast Section */}
              <div className="border-t pt-6">
                <h4 className={`font-bold text-purple-700 mb-4 flex items-center ${isMobile ? 'text-base' : 'text-lg'}`}>
                  <svg className={`mr-2 ${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  Cast
                </h4>
                {/* Cast in single line without roles */}
                <div className="flex flex-wrap gap-2">
                  {data.cast && data.cast.map((actor, index) => (
                    <span key={index} className={`bg-gray-100 text-gray-800 rounded-full font-medium ${isMobile ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1'}`}>
                      {actor.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Show Timings Section */}
              <div>
                <h4 className={`font-bold text-purple-700 mb-3 flex items-center ${isMobile ? 'text-lg' : 'text-2xl'}`}>
                  <svg className={`mr-2 ${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  Show Timings
                </h4>
                {/* Weekly Timings */}
                <div className={`grid gap-2 text-base ${isMobile ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4'}`}>
                  {renderTiming('friday', data.showTimings?.friday)}
                  {renderTiming('saturday', data.showTimings?.saturday)}
                  {renderTiming('sunday', data.showTimings?.sunday)}
                  {renderTiming('monday', data.showTimings?.monday)}
                  {renderTiming('tuesday', data.showTimings?.tuesday)}
                  {renderTiming('wednesday', data.showTimings?.wednesday)}
                  {renderTiming('thursday', data.showTimings?.thursday)}
                </div>

                <div className={`text-center text-gray-600 mt-4 bg-gray-50 rounded-lg p-3 ${isMobile ? 'text-xs' : 'text-xs'}`}>
                  <p>🕐 All timings are in 24-hour format</p>
                  <p>📍 Yogiraj Auditorium </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className={`flex justify-center space-x-4 border-t border-gray-200 bg-gray-50 ${isMobile ? 'p-4' : 'p-6'}`}>
          <button
            onClick={() => setShowTimings(false)}
            className={`bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium ${isMobile ? 'px-4 py-2 text-sm' : 'px-6 py-2'}`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

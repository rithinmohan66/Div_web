var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState, useEffect } = React;

// QRCodeSVG shim using qrcode-generator (no-build replacement for qrcode.react)
function QRCodeSVG({ value, size = 128, fgColor = "#000000", bgColor = "#ffffff", level = "L" }) {
  const qr = qrcode(0, level);
  qr.addData(value || "");
  qr.make();
  const cells = qr.getModuleCount();
  const padding = 2;
  const total = cells + padding * 2;
  const scale = size / total;
  const rects = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (qr.isDark(r, c)) {
        rects.push(
          React.createElement("rect", {
            key: `${r}-${c}`,
            x: (c + padding) * scale,
            y: (r + padding) * scale,
            width: Math.ceil(scale) + 0.5,
            height: Math.ceil(scale) + 0.5,
            fill: fgColor,
          })
        );
      }
    }
  }
  return React.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: `0 0 ${total * scale} ${total * scale}`,
      xmlns: "http://www.w3.org/2000/svg",
      shapeRendering: "crispEdges",
      style: { backgroundColor: bgColor },
      role: "img",
    },
    rects
  );
}


function PostsSection() {
  const [currentTweetIndex, setCurrentTweetIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isImageEnlarged, setIsImageEnlarged] = useState(false);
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

  // Only Dao Division feeds - Images only
  const twitterFeeds = [

    {
      id: 2,
      image: './tweets/poppy.webp',
    },

    {
      id: 3,
      image: './tweets/mh_dinjan.webp',
    },



  ];

  const handleImageClick = () => {
    setIsImageEnlarged(true);
  };

  const closeEnlargedImage = () => {
    setIsImageEnlarged(false);
  };

  const nextTweet = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentTweetIndex((prev) =>
      prev === twitterFeeds.length - 1 ? 0 : prev + 1
    );
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const prevTweet = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentTweetIndex((prev) =>
      prev === 0 ? twitterFeeds.length - 1 : prev - 1
    );
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const goToTweet = (index) => {
    if (isTransitioning || index === currentTweetIndex) return;
    setIsTransitioning(true);
    setCurrentTweetIndex(index);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 flex flex-col hover:bg-gradient-to-b hover:from-white hover:to-emerald-50 transition-all duration-300 overflow-hidden h-full min-h-0 ${isMobile ? 'p-3' : 'p-4 xl:p-6'}`}>
      {/* Header - What's New Style with QR */}
      <div className={`flex items-center justify-between mb-4 ${isMobile ? 'flex-col gap-3' : 'mb-6'}`}>
        <div className={isMobile ? 'hidden' : 'flex-1'}></div>
        <div className="text-center">
          <h3 className={`text-2xl font-bold bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent ${isMobile ? 'text-lg mb-1' : 'text-2xl mb-2'}`}>
            Posts from @SpearCorps
          </h3>
        </div>
        <div className={isMobile ? 'hidden' : 'flex-1 flex justify-end'}>
          <div className="flex flex-col items-center">
            <QRCodeSVG
              value="https://3corps.army.mil"
              size={isMobile ? 40 : 60}
              fgColor="#047857"
              bgColor="#ffffff"
              level="M"
            />
          </div>
        </div>
      </div>

      {/* Tweet Slider */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <div className={`relative flex-1 min-h-[280px] overflow-hidden ${isMobile ? 'mb-2' : 'mb-1'}`}>
          <div className={`border border-gray-200 rounded-lg hover:border-gray-300 transition-all duration-300 h-full flex flex-col overflow-hidden ${isMobile ? 'p-1' : 'p-3'}`}>
            {/* Tweet Image Only */}
            <div
              className={`transition-opacity duration-300 flex-1 overflow-auto min-h-0 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}
            >
              {twitterFeeds[currentTweetIndex].image && (
                <div className="w-full h-full overflow-auto">
                  <img
                    src={twitterFeeds[currentTweetIndex].image}
                    alt="Dao Division Tweet Screenshot"
                    width={745}
                    height={1116}
                    className="w-full h-auto object-contain rounded-lg shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-200 block"
                    onClick={handleImageClick}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTweet}
            disabled={isTransitioning}
            className={`absolute bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 z-10 disabled:opacity-50 disabled:cursor-not-allowed ${isMobile ? '-left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 p-1' : '-left-3 top-1/2 transform -translate-y-1/2 w-10 h-10 p-2'}`}
          >
            <svg
              className={`text-gray-600 ${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={nextTweet}
            disabled={isTransitioning}
            className={`absolute bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 z-10 disabled:opacity-50 disabled:cursor-not-allowed ${isMobile ? '-right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 p-1' : '-right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 p-2'}`}
          >
            <svg
              className={`text-gray-600 ${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Tweet Indicators */}
        <div className={`flex justify-center space-x-1 ${isMobile ? 'mb-2' : 'mb-4'}`}>
          {twitterFeeds.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTweet(index)}
              disabled={isTransitioning}
              className={`rounded-full transition-colors duration-200 ${index === currentTweetIndex
                  ? 'bg-emerald-600'
                  : 'bg-gray-300 hover:bg-gray-400'
                } ${isTransitioning ? 'opacity-50' : ''} ${isMobile ? 'w-1.5 h-1.5' : 'w-2 h-2'}`}
            />
          ))}
        </div>
      </div>

      {/* Enlarged Image Modal */}
      {isImageEnlarged && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeEnlargedImage}
        >
          <div className="relative max-w-6xl max-h-full">
            <button
              onClick={closeEnlargedImage}
              className={`absolute text-white hover:text-gray-300 font-bold z-10 ${isMobile ? '-top-8 right-0 text-lg' : '-top-10 right-0 text-xl'}`}
            >
              ×
            </button>
            <img
              src={twitterFeeds[currentTweetIndex].image}
              alt="Enlarged Dao Division Tweet Screenshot"
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Navigation buttons inside the modal */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevTweet();
              }}
              disabled={isTransitioning}
              className={`absolute bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 z-10 disabled:opacity-50 disabled:cursor-not-allowed ${isMobile ? '-left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 p-1' : '-left-3 top-1/2 transform -translate-y-1/2 w-10 h-10 p-2'}`}
            >
              <svg
                className={`${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextTweet();
              }}
              disabled={isTransitioning}
              className={`absolute bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 z-10 disabled:opacity-50 disabled:cursor-not-allowed ${isMobile ? '-right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 p-1' : '-right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 p-2'}`}
            >
              <svg
                className={`${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

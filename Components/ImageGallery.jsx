var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState, useRef, useEffect, useCallback, memo } = React;
var { ChevronLeft, ChevronRight } = LucideReact;
var { motion, AnimatePresence } = Motion;


// Helper component for lazy loaded images
const LazyImage = ({ src, alt, className, onLoad, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);

  useEffect(() => {
    // Create a new image object to preload the image
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setImageSrc(src);
      setIsLoaded(true);
      if (onLoad) onLoad();
    };
    return () => {
      img.onload = null;
    };
  }, [src, onLoad]);

  return (
    <>
      {!isLoaded && (
        <div className="w-full h-full flex items-center justify-center bg-gray-200 animate-pulse">
          <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {imageSrc && (
        <img
          src={imageSrc}
          alt={alt}
          className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ transition: 'opacity 0.3s ease-in-out' }}
          loading={props.priority === "true" ? "eager" : "lazy"}
          fetchpriority={props.priority === "true" ? "high" : "auto"}
          {...props}
        />
      )}
    </>
  );
}

// Cache version to force browser to fetch new images when updated
const CACHE_VERSION = 'update-1';

// Define thumbnail and full image paths to optimize loading
const createImagePaths = (filename) => {
  // Adding a cache-busting query parameter to prevent the browser from caching the old image
  const basePath = `./images/${filename}?v=${CACHE_VERSION}`;
  return {
    full: basePath,
    thumbnail: basePath, // In a production environment, you would use optimized thumbnails
  };
};

const galleryImages = [


  {
    ...createImagePaths("1.webp"),
    caption: "",
    gridClass: "col-span-1",
    width: 800,
    height: 600,
    priority: "true"
  },
  {
    ...createImagePaths("2.webp"),
    caption: "",
    gridClass: "col-span-2 row-span-2",
    width: 1200,
    height: 800,
    priority: "true"
  },
  {
    ...createImagePaths("3.webp"),
    caption: "",
    gridClass: "col-span-2 row-span-2",
    width: 1200,
    height: 800,
    priority: "true"
  },
  {
    ...createImagePaths("4.webp"),
    caption: "",
    gridClass: "col-span-2 row-span-2",
    width: 1200,
    height: 800,
    priority: "true"
  },
  {
    ...createImagePaths("5.webp"),
    caption: "",
    gridClass: "col-span-2 row-span-2",
    width: 1200,
    height: 800,
    priority: "true"
  },
];

function ImageGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying] = useState(true);
  const [imagesLoaded, setImagesLoaded] = useState({});
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const scrollContainerRef = useRef(null);

  // Responsive design useEffect
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setWindowWidth(width);
    };

    // Initial check
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate dynamic height based on window width
  const calculateImageHeight = useCallback(() => {
    if (isMobile) {
      return Math.max(220, Math.min(340, windowWidth * 0.62)); // Height based on aspect ratio for mobile
    } else {
      return Math.max(360, Math.min(620, windowWidth * 0.42)); // Height based on aspect ratio for desktop
    }
  }, [isMobile, windowWidth]);

  // Preload next few images for smoother transitions
  useEffect(() => {
    let cancelled = false;
    const imagesToPreload = [
      currentIndex,
      (currentIndex + 1) % galleryImages.length,
      (currentIndex + 2) % galleryImages.length
    ];

    imagesToPreload.forEach(index => {
      const img = new Image();
      img.onload = () => {
        if (!cancelled) {
          setImagesLoaded(prev => ({
            ...prev,
            [index]: true
          }));
        }
      };
      img.src = galleryImages[index].full;
    });

    return () => { cancelled = true; };
  }, [currentIndex]);

  // Auto-play functionality with hover pause
  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered]);

  // Scroll to active thumbnail with throttled scroll handler
  useEffect(() => {
    // Only scroll to the thumbnail when the current image is loaded
    if (scrollContainerRef.current && imagesLoaded[currentIndex]) {
      const scrollToActiveThumb = () => {
        const container = scrollContainerRef.current;
        // Find the active thumbnail by index
        const thumbnails = Array.from(container.children);
        const activeThumb = thumbnails[currentIndex];

        if (activeThumb) {
          // Calculate scroll position to center the active thumbnail
          const scrollLeft = activeThumb.offsetLeft - (container.clientWidth / 2) + (activeThumb.clientWidth / 2);
          container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        }
      };

      // Small delay to ensure DOM is updated
      const timeoutId = setTimeout(scrollToActiveThumb, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [currentIndex, imagesLoaded]);

  // Memoize handlers to prevent unnecessary re-renders
  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);



  // Loading state based on preloaded images
  const isCurrentImageLoaded = imagesLoaded[currentIndex];
  const imageHeight = calculateImageHeight();

  return (
    <motion.div
      className="w-full relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Loading indicator */}
      {!isCurrentImageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black bg-opacity-40">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-army-gold border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-2 text-white font-medium">Loading image...</p>
          </div>
        </div>
      )}
      <Card className={`bg-slate-200 shadow-lg border border-slate-300/50 rounded-xl w-full mx-auto ${isMobile ? 'p-2' : 'p-2 md:p-3'}`}>
        {/* Main Image Display */}
        <div
          className="relative mb-4 cursor-pointer group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative rounded-lg overflow-hidden bg-gray-900" style={{ height: `${imageHeight}px` }}>

            {/* Blurred background image */}
            <div className="absolute inset-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`bg-${currentIndex}`}
                  className="w-full h-full"
                  initial={{ opacity: 0, scale: 1.2 }}
                  animate={{ opacity: 1, scale: 1.1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    opacity: { duration: 0.6 },
                    scale: { duration: 0.8 }
                  }}
                >
                  <LazyImage
                    src={galleryImages[currentIndex].full}
                    alt=""
                    className="w-full h-full object-cover filter blur-xl scale-110"
                    width={galleryImages[currentIndex].width}
                    height={galleryImages[currentIndex].height}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Main image with proper aspect ratio */}
            <div className="relative z-0 flex items-center justify-center h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  className="w-full h-full"
                  initial={{
                    opacity: 0,
                    scale: 0.8,
                    y: 20,
                    filter: "blur(10px)"
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: "blur(0px)"
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.1,
                    y: -20,
                    filter: "blur(10px)"
                  }}
                  transition={{
                    duration: 0.7,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    opacity: { duration: 0.5 },
                    scale: { duration: 0.7 },
                    y: { duration: 0.6 },
                    filter: { duration: 0.4 }
                  }}
                >
                  <LazyImage
                    src={galleryImages[currentIndex].full}
                    alt={galleryImages[currentIndex].caption}
                    className="w-full h-full object-cover"
                    width={galleryImages[currentIndex].width}
                    height={galleryImages[currentIndex].height}
                    priority={galleryImages[currentIndex].priority}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-black/5 to-transparent pointer-events-none z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`caption-${currentIndex}`}
                  className="absolute bottom-0 left-0 right-0 p-4 text-white"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.2,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                >
                  <motion.h4
                    className={`font-bold mb-1 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.7)] ${isMobile ? 'text-lg' : 'text-xl'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    {galleryImages[currentIndex].caption || ""}
                  </motion.h4>
                  <motion.p
                    className={`text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)] ${isMobile ? 'text-xs' : 'text-sm'}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 0.9, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    {galleryImages[currentIndex].description || ""}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-0 bottom-0 my-auto w-10 h-10 md:w-12 md:h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-10 opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="text-white w-5 h-5 md:w-6 md:h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-0 bottom-0 my-auto w-10 h-10 md:w-12 md:h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-10 opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="text-white w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>

          {/* Image Counter */}
          <div className={`absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded-full text-xs z-10 ${isMobile ? 'text-xs' : 'text-xs'}`}>
            {currentIndex + 1} / {galleryImages.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className={`mt-3 ${isMobile ? 'mt-2' : 'mt-3'}`}>
          <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-1 rounded-full relative"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / galleryImages.length) * 100}%` }}
              transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 0.5
                }}
              />
            </motion.div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

const ImageGalleryMemo = memo(ImageGallery);
ImageGallery = ImageGalleryMemo;

var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

// Inline SVGs to avoid pulling lucide-react into the initial bundle
const Link2Icon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>
  </svg>
);
const CompassIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
  </svg>
);
const StarIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
// Direct imports for above-the-fold content

// Components loaded as globals (no-build mode)

// Simple skeleton loaders for Suspense fallbacks
const SectionFallback = () => <div className="w-full h-full min-h-[420px] bg-slate-200 animate-pulse rounded-lg"></div>;
const WidgetFallback = () => <div className="w-full h-72 bg-slate-200 animate-pulse rounded-lg"></div>;

function Home() {
  const [isGOCModalOpen, setIsGOCModalOpen] = useState(false);

  const openGOCProfile = () => {
    setIsGOCModalOpen(true);
  };

  const closeGOCProfile = () => {
    setIsGOCModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-emerald-50 relative overflow-x-hidden">

      {/* Content with Higher Z-Index */}
      <div className="relative" style={{ zIndex: 10 }}>
        <SimpleHeader />
        
        {/* Navigation Bar */}
        <BottomNavigation />

        {/* Main Content Area */}
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-4 lg:px-6 py-4">
          
          {/* Top Section: Chiefs + Gallery + Utilities Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-[18rem_1.5rem_minmax(0,1fr)] xl:grid-cols-[20rem_1.5rem_minmax(0,1fr)] gap-4 mb-1 items-start">
            {/* Chief's Corner - Left Sidebar */}
            <div className="w-full max-w-md mx-auto lg:max-w-none lg:mx-0 space-y-4">
              <Suspense fallback={<div className="w-full h-[420px] bg-slate-200 animate-pulse rounded-lg"></div>}>
                <ChiefsCorner onProfileClick={openGOCProfile} />
                <DaoCommandments />
              </Suspense>
            </div>

            {/* Vertical Divider (Left) with subtle icons */}
            <div className="relative hidden lg:flex items-stretch justify-center flex-shrink-0 w-6">
              <div className="h-full border-l border-gray-300/70"></div>
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex flex-col items-center justify-around py-4 pointer-events-none">
                <Link2Icon width={16} height={16} className="text-gray-400" />
                <CompassIcon width={16} height={16} className="text-gray-400" />
                <StarIcon width={16} height={16} className="text-gray-400" />
              </div>
            </div>

            {/* Image Gallery - Center (flexible width) */}
            <div className="min-w-0 w-full lg:col-start-3 lg:row-start-1">
              <Suspense fallback={<div className="w-full aspect-video bg-slate-200 animate-pulse rounded-lg"></div>}>
                <ImageGallery />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Lower Content */}
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-4 lg:px-6 py-1">
          {/* Tab Navigation + Info Modal */}
          <LazyLoadWrapper>
            <Suspense fallback={<SectionFallback />}>
              <SectionInfo />
            </Suspense>
          </LazyLoadWrapper>

          {/* Lower Content Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6 items-stretch">
            {/* Posts Section */}
            <div className="min-h-[420px] sm:min-h-[560px] lg:h-[650px]">
              <LazyLoadWrapper>
                <Suspense fallback={<SectionFallback />}>
                  <PostsSection />
                </Suspense>
              </LazyLoadWrapper>
            </div>

            {/* Utilities Widget */}
            <div className="min-h-[420px] sm:min-h-[560px] lg:h-[650px]">
              <LazyLoadWrapper>
                <Suspense fallback={<SectionFallback />}>
                  <StnInstituteWidget />
                </Suspense>
              </LazyLoadWrapper>
            </div>

            {/* News Section */}
            <div className="min-h-[420px] sm:min-h-[560px] lg:h-[650px]">
              <LazyLoadWrapper>
                <Suspense fallback={<SectionFallback />}>
                  <NewsSection />
                </Suspense>
              </LazyLoadWrapper>
            </div>
          </div>

        </div>
        
        {/* Compact Widgets Row */}
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-4 lg:px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Weather Widget */}
            <LazyLoadWrapper>
              <Suspense fallback={<WidgetFallback />}>
                <div className="h-72">
                  <WeatherWidget />
                </div>
              </Suspense>
            </LazyLoadWrapper>
            
            {/* Movie Widget */}
            <LazyLoadWrapper>
              <Suspense fallback={<WidgetFallback />}>
                <div className="h-72">
                  <MovieWrapper />
                </div>
              </Suspense>
            </LazyLoadWrapper>
            
            {/* Birthday Widget */}
            <LazyLoadWrapper>
              <Suspense fallback={<WidgetFallback />}>
                <div className="h-72">
                  <BirthdayWidget />
                </div>
              </Suspense>
            </LazyLoadWrapper>
          </div>
        </div>
        
        {/* GOC Profile Modal (only loads its content if opened) */}
        {isGOCModalOpen && (
          <Suspense fallback={null}>
            <InfoModal open={isGOCModalOpen} onClose={closeGOCProfile} title="GOC Profile">
              <GOCProfileModal />
            </InfoModal>
          </Suspense>
        )}
        
        {/* Sophisticated Footer */}
        <LazyLoadWrapper>
          <Suspense fallback={<div className="h-40 bg-emerald-900"></div>}>
            <SophisticatedFooter />
          </Suspense>
        </LazyLoadWrapper>
      </div>
    </div>
  );
}

var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function ChiefsCorner({ onProfileClick }) {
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

  return (
    <div className={`relative rounded-2xl overflow-hidden shadow-lg border border-emerald-200 bg-black hover:bg-gradient-to-b hover:from-black hover:to-black transition-all duration-300 ${isMobile ? 'p-4' : 'p-7'}`}>
      {/* Background texture overlay */}
      <div className="absolute inset-0 bg-[url('../images/mil.webp')] opacity-5 bg-cover" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Heading */}
        <h3 className={`font-extrabold text-[#DAA520] tracking-tight text-center whitespace-nowrap ${isMobile ? 'text-base mb-2' : 'text-lg mb-3'}`}>
          General Officer Commanding
          <span className={`block mx-auto mt-1 bg-gradient-to-r from-emerald-500 to-emerald-700 rounded-full ${isMobile ? 'w-16 h-1' : 'w-20 h-1'}`} />
        </h3>

        {/* Photo */}
        <div className={`relative mb-2 ${isMobile ? '-mt-1' : '-mt-1'}`}>
          <img
            src="./images/goc.webp"
            alt="Dao Division Commander"
            className={`rounded-lg shadow-md ${isMobile ? 'w-48 h-48' : 'w-60 h-72'}`}
            loading="lazy"
            width={isMobile ? 192 : 240}
            height={isMobile ? 192 : 288}
          />
        </div>

        {/* Name & Rank */}
        <h3 className={`font-bold text-white text-center ${isMobile ? 'text-lg' : 'text-xl'}`}>
          Maj Gen R S Chandel
        </h3>

        {/* Action Buttons */}
        <div className={`flex ${isMobile ? 'gap-2 w-full max-w-xs' : 'gap-3 w-full max-w-sm'}`}>
          <button
            onClick={onProfileClick}
            className="group flex-1 border-2 border-emerald-600 text-emerald-700 bg-white py-3 px-4 rounded-lg text-sm font-bold hover:bg-gradient-to-r hover:from-emerald-600 hover:to-emerald-700 hover:text-white transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 text-center"
          >
            <span className="flex items-center justify-center gap-2">
              <svg className={`group-hover:scale-110 transition-transform ${isMobile ? 'w-4 h-4' : 'w-4 h-4'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              Profile
            </span>
          </button>
        </div>

      </div>
    </div>
  );
}

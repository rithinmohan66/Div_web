var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function SimpleHeader() {
  return (
    <header className="relative overflow-hidden bg-[#2D2D2D] shadow-2xl">
      {/* Background */}
      <div className="absolute inset-0 opacity-45">
        <img src="./images/mil.webp" alt="Military Background" className="w-full h-full object-cover" fetchpriority="high" />
      </div>

      <div className="relative z-10">
        <div className="max-w-8xl mx-auto px-3 sm:px-6 py-3 sm:py-4">
          <div className="relative min-h-[7rem] sm:min-h-[10rem] flex items-center">
            {/* Simple Logo */}
            <div className="relative z-20 flex items-center">
              <img
                src="./images/daologo.webp"
                alt="Dao Division Logo"
                className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 object-contain"
                width={160}
                height={160}
                loading="eager"
              />

              {/* Military elements with better colors */}
              {/* <div className="hidden md:flex flex-col space-y-2">
                <div className="text-emerald-300 text-sm font-bold tracking-wider">INDIAN ARMY</div>
                <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-400 to-transparent"></div>
              </div> */}
            </div>

            {/* Enhanced Title Section - Shifted right */}
            <div className="absolute inset-0 flex items-center justify-center px-24 sm:px-32 lg:px-44">
              <div className="text-center min-w-0">
                {/* Main Title with white and bold styling */}
                <h1 className="font-black text-[#DAA520] tracking-wider drop-shadow-2xl transform transition-transform duration-800 text-[clamp(2.2rem,8vw,7rem)] leading-none break-words" style={{ fontFamily: 'Shock_Surgent' }}>
                  DAO DIVISION
                </h1>
              </div>
            </div>

            {/* Enhanced Title Section - Invisible placeholder removed */}
          </div>
        </div>

        {/* Enhanced Motto - Bottom center in white with Shock_Surgent font */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-10 w-full px-4">
          <div className="text-center">
            <div className="text-[0.65rem] sm:text-sm md:text-xl text-white font-semibold drop-shadow-lg flex flex-wrap justify-center" style={{ fontFamily: 'Shock_Surgent' }}>
              <span>ANY MISSION</span>
              <span className="mx-2">|</span>
              <span>ANY WHERE</span>
              <span className="mx-2">|</span>
              <span>ANY TIME</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

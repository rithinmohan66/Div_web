var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

const SophisticatedFooter = () => {
  return (
    <footer className="w-screen bg-[#2D2D2D] text-white mt-auto">
      <div className="max-w-full mx-auto px-4 py-2">
        <div className="text-center">
          {/* Top line with vetting information */}
          <div className="text-xs font-medium tracking-wide mb-1">
            <span className="italic">Website has been vetted by Army Cyber Group vide letter No </span>
            {/* <span className="italic">Website has been vetted by Army Cyber Group vide letter No B/5106/ArCyGp/T-3/T&E/HQ 3 Corps dt 19 Jan 24</span> */}
          </div>

          {/* Bottom line with development information */}
          <div className="text-xs font-medium tracking-wide border-t border-emerald-600 pt-1">
            <span className="font-semibold">Designed & Maint by 2 Mtn Div Sig Regt</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

SophisticatedFooter;

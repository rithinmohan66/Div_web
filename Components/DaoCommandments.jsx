var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function DaoCommandments() {
  return (
    <div className="w-full max-w-sm bg-emerald-50 rounded-lg p-3 border-2 border-emerald-600 overflow-hidden relative shadow-inner shadow-emerald-200/50" style={{ height: '210px' }}>
      <h4 className="text-lg font-bold text-center text-emerald-800 mb-2 sticky top-0 bg-emerald-50 z-10 py-1 border-b border-emerald-200/50">
        Dao Commandments
      </h4>

      {/* Seamless infinite scroll container */}
      <div className="absolute inset-0 top-[45px] overflow-hidden">
        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes scrollUp {
            0%   { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          .scroll-track {
            display: flex;
            flex-direction: column;
            animation: scrollUp 15s linear infinite;
          }
          .scroll-track:hover {
            animation-play-state: paused;
          }
        `}} />
        <div className="scroll-track">
          {/* First copy */}
          <div className="w-full px-4 text-left">
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Professional Competence - Indl &amp; Collective</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Op Readiness - Phy &amp; Psy</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Think IA - No Parochialism &amp; Tenure Centricity</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Embrace Tech - Optimise Manpower</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Wk with ownership</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Moderation - Way of Life</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Welfare - Care, Compassion &amp; Connect</p>
          </div>
          {/* Duplicate copy for seamless loop */}
          <div className="w-full px-4 text-left" aria-hidden="true">
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Professional Competence - Indl &amp; Collective</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Op Readiness - Phy &amp; Psy</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Think IA - No Parochialism &amp; Tenure Centricity</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Embrace Tech - Optimise Manpower</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Wk with ownership</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Moderation - Way of Life</p>
            <p className="text-sm text-emerald-900 font-semibold tracking-wide py-2 leading-relaxed border-b border-emerald-100/50">• Welfare - Care, Compassion &amp; Connect</p>
          </div>
        </div>
      </div>
    </div>
  );
}

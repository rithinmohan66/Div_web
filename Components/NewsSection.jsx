var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { Flag, ExternalLink } = LucideReact;



function NewsSection() {

  const newsItems = [
    {
      id: 1,
      title: "VC Schedule",
      excerpt: "VC Schedule of HQ 2 Div as on 27 Mar 2026",
      date: "2026-03-27",
      icon: <Flag className="w-5 h-5" />,
      documentUrl: "./watermark/download.php?show=VC"
    },
    {
      id: 2,
      title: "SQC",
      excerpt: "SQC of the month May 2026",
      date: "2026-03-27",
      icon: <Flag className="w-5 h-5" />,
      documentUrl: "./watermark/download.php?show=SQC"
    },
    {
      id: 3,
      title: "Glimpses of Echoes",
      excerpt: "Glimpses of Echoes",
      date: "2026-03-27",
      icon: <Flag className="w-5 h-5" />,
      documentUrl: "./watermark/download.php?show=Glimpses"
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 flex flex-col h-full min-h-0 transition-all duration-300 overflow-hidden w-full relative">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <img src="./images/mil.webp" alt="BG" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 p-4 xl:p-6 flex flex-col h-full min-h-0">
        <div className="text-center mb-6">
          <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
            What's New
          </h3>
        </div>

        <div
          className="flex-1 overflow-hidden relative"
        >
          <style dangerouslySetInnerHTML={{
            __html: `
            @keyframes newsScrollUp {
              0%   { transform: translateY(0); }
              100% { transform: translateY(-50%); }
            }
            .news-scroll-track {
              display: flex;
              flex-direction: column;
              gap: 1rem;
              animation: newsScrollUp 20s linear infinite;
            }
            .news-scroll-track:hover {
              animation-play-state: paused;
            }
          `}} />

          <div className="news-scroll-track">
            {/* Duplicate items for seamless loop */}
            {[...newsItems, ...newsItems, ...newsItems].map((item, index) => (
              <div key={index} className="border border-gray-100 rounded-xl p-4 sm:p-5 bg-white shadow-sm hover:shadow-md transition-all border-l-4 border-l-emerald-500">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-base sm:text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">{item.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-400">{item.date}</span>
                      <button
                        onClick={() => window.open(item.documentUrl, '_blank')}
                        className="text-emerald-600 text-sm font-bold flex items-center gap-1 hover:text-emerald-800 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" /> Open Document
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

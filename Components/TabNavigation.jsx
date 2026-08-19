var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

const tabs = [
  { id: "dao", label: "DAO HISTORY" },
  { id: "torchbearers", label: "TORCH BEARERS" },
  { id: "team", label: "THE TEAM" },
  { id: "dinjan", label: "DINJAN AT A GLANCE" },
  { id: "gallery", label: "PHOTO GALLERY" }
];

function TabNavigation({ activeTab, onTabChange, onOpenModal }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return (
    /* flex-wrap - ithu thaan buttons-ai adutha line-ku kondu sellum */
    <div className="flex flex-wrap justify-center gap-3 md:gap-5 mb-6 px-4">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          /* whitespace-nowrap-ai eduthuvittaen, appothaan button kulla text madiyum */
          className={`relative rounded-lg border-2 font-black transition-all duration-300 cursor-pointer 
            ${isMobile ? 'px-4 py-3 text-xs leading-tight min-w-[120px]' : 'px-10 py-4 text-lg'} 
            ${activeTab === tab.id
              ? "bg-emerald-600 text-white border-emerald-600 shadow-lg"
              : "bg-white border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white"
            }`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onTabChange(tab.id);
            if (onOpenModal) onOpenModal(tab.id);
          }}
        >
          {/* Ippo 'DIMAPUR AT A GLANCE' muzhusaaga theriyum */}
          {tab.label}
        </button>
      ))}
    </div>
  );
}

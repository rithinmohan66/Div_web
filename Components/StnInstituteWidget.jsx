var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState, lazy, Suspense } = React;


// Components loaded as globals (no-build mode)

function StnInstituteWidget() {
  const [showSargam, setShowSargam] = useState(false);
  const [showCSD, setShowCSD] = useState(false);
  const [showSwimmingPool, setShowSwimmingPool] = useState(false);
  const [showSportsComplex, setShowSportsComplex] = useState(false);
  const [showStationInfo, setShowStationInfo] = useState(false);
  const [showAPS, setShowAPS] = useState(false);
  const [showKV, setShowKV] = useState(false);
  const [showPuffinBilly, setShowPuffinBilly] = useState(false);
  const [showHeritage, setShowHeritage] = useState(false);

  const openModal = (modalType) => {
    switch (modalType) {
      case "sajni": setShowSargam(true); break;
      case "csd": setShowCSD(true); break;
      case "swimming": setShowSwimmingPool(true); break;
      case "sports": setShowSportsComplex(true); break;
      case "aps": setShowAPS(true); break;
      case "kv": setShowKV(true); break;
      case "puffin": setShowPuffinBilly(true); break;
      case "heritage": setShowHeritage(true); break;
      default: break;
    }
  };

  const items = [
    {
      icon: "🏫",
      title: "Army Public School",
      desc: "Schooling Excellence",
      hoverClasses: "hover:bg-amber-50 hover:border-amber-200",
      iconClasses: "bg-amber-100 text-amber-600 group-hover:bg-amber-200",
      textClasses: "text-amber-800 group-hover:text-amber-900",
      descClasses: "text-amber-600",
      image: "./images/stn_instt/aps/1.webp",
      modalType: "aps"
    },
    {
      icon: "🏫",
      title: "Kendriya Vidyalaya",
      desc: "School",
      hoverClasses: "hover:bg-amber-50 hover:border-amber-200",
      iconClasses: "bg-amber-100 text-amber-600 group-hover:bg-amber-200",
      textClasses: "text-amber-800 group-hover:text-amber-900",
      descClasses: "text-amber-600",
      image: "./images/stn_instt/kv/1.webp",
      modalType: "kv"
    },
    {
      icon: "🛒",
      title: "Sargam",
      desc: "Shopping complex",
      hoverClasses: "hover:bg-emerald-50 hover:border-emerald-200",
      iconClasses: "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200",
      textClasses: "text-emerald-800 group-hover:text-emerald-900",
      descClasses: "text-emerald-600",
      image: "./images/stn_instt/sajni/1.webp",
      modalType: "sajni"
    },
    {
      icon: "🛍️",
      title: "Dao CSD",
      desc: "Grocery shopping",
      hoverClasses: "hover:bg-amber-50 hover:border-amber-200",
      iconClasses: "bg-amber-100 text-amber-600 group-hover:bg-amber-200",
      textClasses: "text-amber-800 group-hover:text-amber-900",
      descClasses: "text-amber-600",
      image: "./images/stn_instt/csd/1.webp",
      modalType: "csd"
    },
    {
      icon: "👥",
      title: "Dao Offrs' Instt",
      desc: "Social gathering",
      hoverClasses: "hover:bg-green-50 hover:border-green-200",
      iconClasses: "bg-green-100 text-green-600 group-hover:bg-green-200",
      textClasses: "text-green-800 group-hover:text-green-900",
      descClasses: "text-green-600",
      image: "./images/stn_instt/doi/1.webp",
      isStationInfo: true,
    },
    {
      icon: "🏊",
      title: "Swimming Pool",
      desc: "Swimming facility",
      hoverClasses: "hover:bg-cyan-50 hover:border-cyan-200",
      iconClasses: "bg-cyan-100 text-cyan-600 group-hover:bg-cyan-200",
      textClasses: "text-cyan-800 group-hover:text-cyan-900",
      descClasses: "text-cyan-600",
      image: "./images/stn_instt/swimming_pool/1.webp",
      modalType: "swimming"
    },
    {
      icon: "⚽",
      title: "Sports Complex",
      desc: "Physical Activities",
      hoverClasses: "hover:bg-blue-50 hover:border-blue-200",
      iconClasses: "bg-blue-100 text-blue-600 group-hover:bg-blue-200",
      textClasses: "text-blue-800 group-hover:text-blue-900",
      descClasses: "text-blue-600",
      image: "./images/stn_instt/sports_complex/1.webp",
      modalType: "sports"
    },
    {
      icon: "🚂",
      title: "Puffing Billy",
      desc: "Locomotive Memorial",
      hoverClasses: "hover:bg-gray-50 hover:border-gray-200",
      iconClasses: "bg-gray-100 text-gray-600 group-hover:bg-gray-200",
      textClasses: "text-gray-800 group-hover:text-gray-900",
      descClasses: "text-gray-600",
      image: "./images/stn_instt/puffin_billy/1.webp",
      modalType: "puffin"
    },
    {
      icon: "🏛️",
      title: "Heritage Hall",
      desc: "Museum & History",
      hoverClasses: "hover:bg-amber-50 hover:border-amber-200",
      iconClasses: "bg-amber-100 text-amber-600 group-hover:bg-amber-200",
      textClasses: "text-amber-800 group-hover:text-amber-900",
      descClasses: "text-amber-600",
      image: "./images/stn_instt/heritage/1.webp",
      modalType: "heritage"
    },
  ];

  return (
    <>
      <div className="relative bg-white rounded-2xl shadow-lg border border-gray-200 h-full min-h-0 overflow-hidden">
        <div className="absolute inset-0">
          <img src="./images/mil.webp" alt="BG" className="w-full h-full object-cover opacity-5" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/80 to-emerald-50/20" />
        </div>

        <div className="relative z-0 p-4 xl:p-5 flex flex-col h-full min-h-0">
          <div className="flex items-center justify-center mb-4">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-center bg-gradient-to-r from-emerald-700 to-emerald-600 bg-clip-text text-transparent">
              Station Institutes of Dinjan
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto pr-2 custom-scrollbar min-h-0">
            {items.map((item, idx) => (
              <button
                key={idx}
                onClick={() => item.isStationInfo ? setShowStationInfo(true) : openModal(item.modalType)}
                className={`flex items-start p-3 rounded-xl transition-all duration-300 hover:shadow-md group bg-white/90 border border-gray-100 ${item.hoverClasses} relative overflow-hidden text-left transform hover:-translate-y-1`}
              >
                <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300 bg-cover bg-center"
                  style={{ backgroundImage: `url('${item.image}')` }} />

                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 ${item.iconClasses} relative z-0 shadow-sm`}>
                  <span className="text-xl">{item.icon}</span>
                </div>

                <div className="min-w-0 flex-1 relative z-0">
                  <div className={`font-bold text-sm md:text-base leading-tight ${item.textClasses}`}>
                    {item.title}
                  </div>
                  {item.desc && (
                    <div className={`text-xs mt-0.5 opacity-80 ${item.descClasses}`}>
                      {item.desc}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {showSargam && (
        <Suspense fallback={null}>
          <SargamModal showSargam={showSargam} setShowSargam={setShowSargam} />
        </Suspense>
      )}
      {showCSD && (
        <Suspense fallback={null}>
          <CSDModal showCSD={showCSD} setShowCSD={setShowCSD} />
        </Suspense>
      )}
      {showSwimmingPool && (
        <Suspense fallback={null}>
          <SwimmingPoolModal showSwimmingPool={showSwimmingPool} setShowSwimmingPool={setShowSwimmingPool} />
        </Suspense>
      )}
      {showSportsComplex && (
        <Suspense fallback={null}>
          <SportsComplexModal showSportsComplex={showSportsComplex} setShowSportsComplex={setShowSportsComplex} />
        </Suspense>
      )}
      {showStationInfo && (
        <Suspense fallback={null}>
          <StationInfoModal showStationInfo={showStationInfo} setShowStationInfo={setShowStationInfo} />
        </Suspense>
      )}
      {showAPS && (
        <Suspense fallback={null}>
          <APSModal showAPS={showAPS} setShowAPS={setShowAPS} />
        </Suspense>
      )}
      {showKV && (
        <Suspense fallback={null}>
          <KVModel showKV={showKV} setShowKV={setShowKV} />
        </Suspense>
      )}
      {showPuffinBilly && (
        <Suspense fallback={null}>
          <PuffinBillyModal showPuffinBilly={showPuffinBilly} setShowPuffinBilly={setShowPuffinBilly} />
        </Suspense>
      )}
      {showHeritage && (
        <Suspense fallback={null}>
          <HeritageModal showHeritage={showHeritage} setShowHeritage={setShowHeritage} />
        </Suspense>
      )}
    </>
  );
}

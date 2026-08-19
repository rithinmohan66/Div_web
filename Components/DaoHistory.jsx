var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function DaoHistory() {
  const [isMobile, setIsMobile] = useState(false);
  const [showMotto, setShowMotto] = useState(false);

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
    <div className="space-y-4">
      {/* Navigation Button */}
      <div className="flex justify-center mb-4">
        <button
          onClick={() => setShowMotto(!showMotto)}
          className="flex items-center gap-2 px-6 py-2 bg-emerald-700 text-white rounded-full font-bold hover:bg-emerald-800 transition-all shadow-md group"
        >
          {showMotto ? (
            <>
              <svg className="w-5 h-5 transform rotate-180 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              Back to General History
            </>
          ) : (
            <>
              View Raising, Insignia & Motto
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>
      </div>

      {showMotto ? (
        <RaisingMotto />
      ) : (
        <section className="bg-white rounded-xl border border-gray-200 shadow p-5 md:p-6">
          <div className={`grid ${isMobile ? 'grid-cols-1' : 'md:grid-cols-2'} gap-6 md:gap-8 items-start`}>
            {/* Left: Numbered history */}
            <div>
              <ol className={`bg-emerald-50 rounded-lg p-6 space-y-5 text-gray-800 leading-relaxed ${isMobile ? 'text-base' : 'text-xl'} font-medium text-justify list-decimal list-inside`}>
                {[
                  "Nestled within Upper Assam serene landscape, in a secluded enclave, Dinjan preserves an extraordinary chapter of World War-II. Amidst the lush tea estates, rice paddies and pristine Brahmaputra, the echoes of wartime seldom lingers. Dinjan located in the vicinity of Upper Assam commercial hubs of Dibrugarh and Tinsukia, saw its first tea estates established in late 1830s after British explorers discovered wild tea plants in Assam in the 1820s. The tea estates of Dinjan developed rapidly in the following decades, driven by British enterprise & local labour, and the area became the part of the broader transformation that made Assam one of the World prominent tea-producing regions.",
                  "Dinjan is best known for its strategic role in World War-II as the site of a major Allied airfield, which significantly influenced both local and global events durin the war years. In 1882, the first steam train in the region ran from Dibrugarh to Dinjan (Panitola) marking its growing importance as a transportation hub in colonial Assam. Lets unearth the hidden narrative of Dinjan military history - a seamless fusion of the past and the present, yearning to be explored and commemorated.",
                  "Dinjan Military Station played a crucial role during World War-II as a major Allied airbase and Medical Evacuation and Hospital Centre for soldiers coming from Burma/ Myanmar. It was established in 1942, build on an Assam tea plantation gardens, in response to the Japanese invasion of Burma in December 1941. Dinjan became the centre for Allied logistical and air operations after the fall of Singapore and Rangoon. Its airfield enabled a crucial supply corridor between India and China, with numerous Royal Air Force and USAAF squadrons based here for protection, bombing, reconnaissance and cargo operations. Dinjan served as a key supply and combat base for the Allied Forces in the China-Burma-India (CBI) Theatre, particularly for supporting missions over The Hump (the treacherous air route over the Himalayan Mountains) to China. Dinjan significance stemmed from the strategic location over Burma frontlines, making it a vital logistics hub for the movement of troops, equipment and supplies between India, Burma & China. The airbase established and operations were marked by challenges such as difficult terrain, inclememt weather & Japanese air threats. Dinjan Military Station is a living heritage of wartime exigencies and a continuing pillar of India's growing defense capability.",
                ].map((text, index) => (
                  <li key={index}>{text}</li>
                ))}
              </ol>
            </div>

            {/* Right: Formation sign / image */}
            <div className="flex flex-col items-center">
              <div className="w-full max-w-sm aspect-square bg-slate-100 rounded-xl border border-gray-200 overflow-hidden shadow">
                <img 
                  src="./images/daologo.webp" 
                  alt="Formation sign" 
                  className="w-full h-full object-contain p-6"
                  width={320}
                  height={320}
                  loading="lazy"
                />
              </div>
              <div className={`bg-emerald-800 mt-3 rounded-lg p-6 text-emerald-50 text-justify leading-relaxed font-semibold ${isMobile ? 'text-base' : 'text-xl'}`}>
                <p className="mb-4">
                  4. The 2nd Infantry Division was originally formed during the World War-II on 15 August 1942, from the redesignation of 30th Indian Infantry Brigade. It served for deception and logistical control under Persia & Iraq Command and underwent several conversions before being disbanded on 14 October 1944.
                </p>
                <p>
                  5. Military Insignias are vital emblems that contribute to the ceremonial and symbolic aspects of military life, preserving legacy and commemorating the service and sacrifice of gallant soldiers. They are essential for operational effectiveness and fostering the spirit and pride of the military community. The Crest or Formation Insignia of 2 Mountain Division features two gold Dao (traditional curved swords used by hill tribes of North-East India) on a black shield with a white edge. This traditional weapon symbolises vigilance, heritage and the fighting spirit of the Division. The black shield reflects readiness & resolve while the white border symbolises purity & peace, complementing the trusty dao representing of martial prowess. This distinctive insignia represents the Division connection to the mountainous and tribal areas of Indias North-East, where such weapons carry cultural significance.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

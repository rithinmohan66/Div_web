var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function RaisingMotto() {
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
    <section className="bg-white rounded-xl border border-gray-200 shadow p-5 md:p-6">
      <div className={`grid ${isMobile ? 'grid-cols-1' : 'md:grid-cols-2'} gap-6 md:gap-8 items-start`}>
        {/* Left: Raising and Motto */}
        <div className="space-y-6">
          <div className="bg-emerald-50 rounded-lg p-6 border border-emerald-100">
            <h3 className="text-2xl font-bold text-emerald-900 mb-4 border-b border-emerald-200 pb-2">RAISING</h3>
            <p className="text-gray-800 leading-relaxed text-lg text-justify font-medium">
              By the end of October, consequent to the Chinese aggression, it was realized that one Brigade Headquarter could not control such a vast area from Subansiri to Lohit. On 28th October, Headquarters 2 Infantry Division was raised to form part of 4 Corps at Panitola with a nucleus staff taken out of Headquarters 23 Infantry Division. Major General MS Pathania was designated to be its first General Officer Commanding. 5 and 11 Infantry Brigades were placed under its command within days of its raising. The new Divisional Headquarters assumed command over 5 and 11 Infantry Brigades. HQ 5 Infantry Brigade was made to locate itself alongwith 2 Jammu and Kashmir Rifles and 9 Assam Rifles in Subansiri Valley and 2 Madras, 2/8 GR and 11 Assam Rifles in Siang Valley. In Dibang Valley, 2 Assam Rifles with 13 platoons were deployed. Headquarters 11 Infantry Brigade was located at Walong with 6 Kumaon, 4 Sikh, 3/3 Gorkha Rifles (4 Dogra arrived later), one group 17 Para Field Regiment and seven platoons of 2 Assam Rifles. On the night of 21 November, when the cease fire was declared, the Division was holding the defence along the line Sarli, Huri, Taliha, Walong, Anini and Hayuliang.
            </p>
          </div>

          <div className="bg-emerald-900 rounded-lg p-6 text-emerald-50 shadow-inner">
            <h3 className="text-2xl font-bold mb-4 border-b border-emerald-700 pb-2">MOTTO</h3>
            <p className="text-xl italic font-semibold text-center py-4">
              "ANY MISSION, ANYWHERE, ANYTIME"
            </p>
            <p className="mt-4 text-justify leading-relaxed">
              The motto of the Division was "They Shall Not Pass". This was later revised to a more dynamic and mission-oriented motto:"ANY MISSION, ANYWHERE, ANYTIME".
            </p>
          </div>
        </div>

        {/* Right: Insignia details */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-sm aspect-square bg-slate-100 rounded-xl border border-gray-200 overflow-hidden shadow mb-6">
            <img 
              src="./images/daologo.webp" 
              alt="2 Mountain Division Formation Sign" 
              className="w-full h-full object-contain p-6" 
              width={320}
              height={320}
              loading="lazy"
            />
          </div>

          <div className="bg-emerald-50 rounded-lg p-6 border border-emerald-100 w-full">
            <h3 className="text-2xl font-bold text-emerald-900 mb-4 border-b border-emerald-200 pb-2">INSIGNIA</h3>
            <p className="text-gray-800 leading-relaxed text-lg text-justify font-medium">
              During a tour of the Division's area of responsibility, the first GOC, Major General MS Pathania, was presented with a traditional Dah by local headman. This weapon, commonly carried and used by local tribesmen, inspired the Division's formation sign. Consequently, two Dahs with their cutting edges facing each other were adopted as the insignia of the 2 Infantry Division. After its reorganization and redesignation as 2 Mountain Division on 23 May 1964, a distinction became necessary as 39 Mountain Division - being senior - retained the title "Dah Division". Therefore, the term "DAO," reflecting the local pronunciation of "Dah" was adopted as the title of 2 Mountain Division.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

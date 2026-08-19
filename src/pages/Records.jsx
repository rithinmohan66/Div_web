var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

const recordLinks = [
  { id: 1, name: "1 GR", url: "https://1grrecords.army.mil", img: "./images/records/1gr.webp" },
  { id: 2, name: "3 GR", url: "https://3grrecords.army.mil", img: "./images/records/3gr.webp" },
  { id: 3, name: "4 GR", url: "https://4grrecords.army.mil", img: "./images/records/4gr.webp" },
  { id: 4, name: "5 GR", url: "https://5grrecords.army.mil", img: "./images/records/5gr.webp" },
  { id: 5, name: "8 GR", url: "https://8grrecords.army.mil", img: "./images/records/8gr.webp" },
  { id: 6, name: "9 GR", url: "https://9grrecords.army.mil", img: "./images/records/9gr.webp" },
  { id: 7, name: "11 GR", url: "https://11grrecords.army.mil", img: "./images/records/11gr.webp" },
  { id: 8, name: "AAD", url: "https://aadrecords.army.mil", img: "./images/records/aad.webp" },
  { id: 9, name: "AEC", url: "https://aecrecords.army.mil", img: "./images/records/aec.webp" },
  { id: 10, name: "AMC", url: "https://amcrecords.army.mil", img: "./images/records/amc.webp" },
  { id: 11, name: "AOC", url: "https://aocrecords.army.mil", img: "./images/records/aoc.webp" },
  { id: 12, name: "APS", url: "https://apsrecords.army.mil", img: "./images/records/aps.webp" },
  { id: 13, name: "APTC", url: "https://aptcrecords.army.mil", img: "./images/records/aptc.webp" },
  { id: 14, name: "ARMOURED", url: "https://armdrecords.army.mil", img: "./images/records/armd.webp" },
  { id: 15, name: "ARTILLERY", url: "https://artyrecords.army.mil", img: "./images/records/arty.webp" },
  { id: 16, name: "ASC SOUTH", url: "https://ascrecordssouth.army.mil", img: "./images/records/asc.webp" },
  { id: 17, name: "ASC(AT)", url: "https://ascatrecordsat.army.mil", img: "./images/records/ascat.webp" },
  { id: 18, name: "ASSAM", url: "https://assamrecords.army.mil", img: "./images/records/assam.webp" },
  { id: 19, name: "AVN", url: "https://armyavnrecords.army.mil", img: "./images/records/avn.webp" },
  { id: 20, name: "BEG KIRKEE", url: "https://begrecords.army.mil", img: "./images/records/beg.webp" },
  { id: 21, name: "BEG ROURKEE", url: "https://begrecordrke.army.mil", img: "./images/records/begrke.webp" },
  { id: 22, name: "BIHAR", url: "https://biharrecords.army.mil", img: "./images/records/bihar.webp" },
  { id: 23, name: "CMP", url: "https://cmprecords.army.mil", img: "./images/records/cmp.webp" },
  { id: 24, name: "DOGRA", url: "https://dograrecords.army.mil", img: "./images/records/dogra.webp" },
  { id: 25, name: "DSC", url: "https://dscrecords.army.mil", img: "./images/records/dsc.webp" },
  { id: 26, name: "EME", url: "https://emerecords.army.mil", img: "./images/records/eme.webp" },
  { id: 27, name: "GARH RIF", url: "https://garhrecords.army.mil", img: "./images/records/garh.webp" },
  { id: 28, name: "GRENADIERS", url: "https://grenadiersrecords.army.mil", img: "./images/records/gren.webp" },
  { id: 29, name: "GUARDS", url: "https://guardsrecords.army.mil", img: "./images/records/guards.webp" },
  { id: 30, name: "INT", url: "https://intrecords.army.mil", img: "./images/records/int.webp" },
  { id: 31, name: "JAK LI", url: "https://jaklirecords.army.mil", img: "./images/records/jakli.webp" },
  { id: 32, name: "JAK RIF", url: "https://jakrifrecords.army.mil", img: "./images/records/jakrif.webp" },
  { id: 33, name: "JAT", url: "https://jatrecords.army.mil", img: "./images/records/jat.webp" },
  { id: 34, name: "KUMAON", url: "https://kumaonrecords.army.mil", img: "./images/records/kumaon.webp" },
  { id: 35, name: "LADAKH SCOUTS", url: "https://ladakscoutsrecords.army.mil", img: "./images/records/ladak.webp" },
  { id: 36, name: "MADRAS", url: "https://madrasrecords.army.mil", img: "./images/records/madras.webp" },
  { id: 37, name: "MAHAR", url: "https://maharrecords.army.mil", img: "./images/records/mahar.webp" },
  { id: 38, name: "MARATHA LI", url: "https://maratharecords.army.mil", img: "./images/records/maratha.webp" },
  { id: 39, name: "MECH INF", url: "https://mechrecords.army.mil", img: "./images/records/mech.webp" },
  { id: 40, name: "MEG", url: "https://megrecords.army.mil", img: "./images/records/meg.webp" },
  { id: 41, name: "PARA", url: "https://pararecords.army.mil", img: "./images/records/para.webp" },
  { id: 42, name: "PBG", url: "https://pbgrecords.army.mil", img: "./images/records/pbg.webp" },
  { id: 43, name: "PIONEER", url: "https://pioneerrecords.army.mil", img: "./images/records/pioneer.webp" },
  { id: 44, name: "PUNJAB", url: "https://punjabrecords.army.mil", img: "./images/records/punjab.webp" },
  { id: 45, name: "RAJPUT", url: "https://rajputrecords.army.mil", img: "./images/records/rajput.webp" },
  { id: 46, name: "RAJRIF", url: "https://rajrifrecords.army.mil", img: "./images/records/rajrif.webp" },
  { id: 47, name: "RVC", url: "https://rvcrecords.army.mil", img: "./images/records/rvc.webp" },
  { id: 48, name: "SIGNALS", url: "https://signalsrecords.army.mil", img: "./images/records/signals.webp" },
  { id: 49, name: "SIKH", url: "https://sikhrecords.army.mil", img: "./images/records/sikh.webp" },
  { id: 50, name: "SIKH LI", url: "https://sikhlirecords.army.mil", img: "./images/records/sikhli.webp" },
];

function Records() {
  const handleClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-x-hidden">
      <div className="fixed inset-0 opacity-30 pointer-events-none z-0">
        <img src="./images/mil.webp" alt="" className="w-full h-full object-cover mix-blend-overlay" />
      </div>

      <div className="relative" style={{ zIndex: 10 }}>
        <SimpleHeader />
        <BottomNavigation />

        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-emerald-800">Records Portal</h1>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {recordLinks.map((link) => (
              <div
                key={link.id}
                onClick={() => handleClick(link.url)}
                className="bg-white rounded-lg shadow p-3 border border-gray-200 hover:shadow-md hover:border-emerald-300 transition-all duration-200 cursor-pointer group"
              >
                <div className="w-10 h-10 mx-auto mb-2 flex items-center justify-center">
                  <img
                    src={link.img}
                    alt={link.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-200"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
                <h3 className="text-xs font-semibold text-gray-800 text-center leading-tight group-hover:text-emerald-800 transition-colors">
                  {link.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        <SophisticatedFooter />
      </div>
    </div>
  );
}

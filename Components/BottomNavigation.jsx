var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

// Inline SVG to avoid pulling lucide-react into the initial bundle
const HomeIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

/* 🔹 Reusable Dropdown Menu Component */
function DropdownMenu({ label, items, width = "w-48" }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        clearTimeout(window[`${label}Timeout`]);
        setIsOpen(true);
      }}
      onMouseLeave={() => {
        window[`${label}Timeout`] = setTimeout(() => setIsOpen(false), 100);
      }}
    >
      <div className="block px-3 py-1 text-gray-800 hover:bg-[#DAA520] hover:text-black cursor-pointer flex items-center justify-between font-bold text-base">

        <span>{label}</span>
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
      {isOpen && (
        <div
          className={`absolute left-full top-0 ml-1 bg-white rounded-lg shadow-lg ${width}`}
          style={{ zIndex: 10000 }}
        >
          {items.map((item, idx) => (
            <div key={idx}>
              <a
                key={idx}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 text-gray-800 hover:bg-[#DAA520] hover:text-black transition-colors duration-150 font-bold"
              >
                <div className="font-medium text-sm">{item.name}</div>
              </a>
              {idx < items.length - 1 && <div className="border-t border-gray-800 mx-2 my-1"></div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BottomNavigation() {
  const [isCommandsOpen, setIsCommandsOpen] = useState(false);
  const [isCorpsOpen, setIsCorpsOpen] = useState(false);
  const [isUnitsOpen, setIsUnitsOpen] = useState(false);
  const [isMiscOpen, setIsMiscOpen] = useState(false);
  const [isQuickLinksOpen, setIsQuickLinksOpen] = useState(false);

  const commands = [
    { name: "Southern Command", icon: "sc.png", path: "https://scweb.army.mil" },
    { name: "Eastern Command", icon: "ec.png", path: "https://ecweb.army.mil" },
    { name: "Western Command", icon: "wc.png", path: "https://wcweb.army.mil" },
    { name: "Central Command", icon: "cc.png", path: "https://ccweb.army.mil" },
    { name: "Northern Command", icon: "nc.png", path: "https://ncweb.army.mil" },
    { name: "South Western Command", icon: "swc.png", path: "https://swcweb.army.mil" },
    { name: "ARTRAC", icon: "artrac.png", path: "https://artracweb.army.mil" },
  ];

  const corps = [
    { name: "3 Corps", icon: "3_corps.png", path: "https://3corps.army.mil" },
    { name: "4 Corps", icon: "4_corps.png", path: "https://4corps.army.mil" },
    { name: "17 Corps", icon: "17_corps.png", path: "https://17corps.army.mil" },
    { name: "33 Corps", icon: "33_corps.png", path: "https://33corps.army.mil" },


  ];


  const units = [
    { name: "2 Mtn Arty Bde", icon: "", path: "https://2div.army.mil/2_ARTY_BDE/cdr.html" },
    { name: "82 Mtn Bde", icon: "", path: "https://2div.army.mil/82_MTN_BDE/cdr.html" },
    { name: "117 Mtn Bde", icon: "", path: "https://2div.army.mil/117_MTN_BDE/cdr.html" },
    { name: "181 Mtn Bde", icon: "", path: "https://2div.army.mil/181_MTN_BDE/cdr.html" },
  ];

  const miscItems = [
    { name: "VIDESH YATRA 2.0", icon: "✈️", desc: "", path: "https://videshyatra.army.mil" },
    { name: "DISHA ", icon: "📍", desc: "", path: "https://disha.army.mil" },
    { name: "ASAAN", icon: "🪖", desc: "", path: "https://asaan.army.mil" },
  ];

  const quickLinksItems = [
    { name: "eOffice", icon: "./icons/eoffice1.png", path: "https://ecweb.army.mil/e-office.php" },
    { name: "Spear Mail", icon: "./icons/mail.png", path: "https://3corpsmail.army.mil" },
    { name: "VC Scheduler", icon: "./icons/vc1.png", path: "https://vcmgmt.army.mil" },
    { name: "ASIGMA", icon: "./icons/asigma.png", path: "https://awan.dimapur.army.mil" },

  ];

  return (
    <nav className="bg-[#2D2D2D] relative overflow-visible shadow-lg">
      {/* Background */}
      <div className="absolute inset-0 opacity-45">
        <img
          src="./images/mil.webp"
          alt="Military Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10">
        <div className="max-w-8xl mx-auto px-2 sm:px-3 py-2">
          <div className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
            {/* Home Button */}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors border border-emerald-500/30 hover:border-emerald-400 relative z-20"
              style={{ fontFamily: "Poppins" }}
            >
              <HomeIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="tracking-wider">HOME</span>
            </a>

            <a
              href="https://portal.army.mil"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors"
              style={{ fontFamily: "Poppins" }}
            >
              ARMY PORTAL
            </a>

            <a
              href="https://msweb.army.mil"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors"
              style={{ fontFamily: "Poppins" }}
            >
              MS WEB
            </a>

            {/* Commands Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                clearTimeout(window.commandsTimeout);
                setIsCommandsOpen(true);
              }}
              onMouseLeave={() => {
                window.commandsTimeout = setTimeout(
                  () => setIsCommandsOpen(false),
                  100
                );
              }}
            >
              <button
                className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors "
                style={{ fontFamily: "Poppins" }}
              >
                COMMANDS
              </button>
              {isCommandsOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg w-48" style={{ zIndex: 1000 }}>
                  {commands.map((cmd, idx) => (
                    <div key={idx}>
                      <a
                        key={idx}
                        href={`${cmd.path
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-2 text-gray-800 hover:bg-[#DAA520] hover:text-black transition-colors duration-200 flex items-center"
                      >
                        <img
                          src={`./fmn_sign/${cmd.icon}`}
                          alt={cmd.name}
                          className="w-8 h-8 object-contain mr-3"
                        />
                        <span className="text-sm font-bold">{cmd.name}</span>
                      </a>
                      {idx < commands.length - 1 && <div className="border-t border-gray-800 mx-2 my-1"></div>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Corps Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                clearTimeout(window.corpsTimeout);
                setIsCorpsOpen(true);
              }}
              onMouseLeave={() => {
                window.corpsTimeout = setTimeout(
                  () => setIsCorpsOpen(false),
                  100
                );
              }}
            >
              <button
                className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors "
                style={{ fontFamily: "Poppins" }}
              >
                CORPS
              </button>
              {isCorpsOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg w-48" style={{ zIndex: 1000 }}>
                  {corps.map((divItem, idx) => (
                    <div key={idx}>
                      <a
                        key={idx}
                        href={divItem.path ? divItem.path : `/${divItem.path
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-2 text-gray-800 hover:bg-[#DAA520] hover:text-black transition-colors duration-200 flex items-center font-bold"
                      >
                        {divItem.icon && (
                          <img
                            src={`./fmn_sign/${divItem.icon}`}
                            alt={divItem.name}
                            className="w-10 h-10 object-contain mr-3"
                          />
                        )}
                        <span className="text-sm">{divItem.name}</span>
                      </a>
                      {idx < corps.length - 1 && <div className="border-t border-gray-800 mx-2 my-1"></div>}
                    </div>
                  ))}
                </div>
              )}
            </div>


            {/* Units Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                clearTimeout(window.unitsTimeout);
                setIsUnitsOpen(true);
              }}
              onMouseLeave={() => {
                window.unitsTimeout = setTimeout(() => setIsUnitsOpen(false), 100);
              }}
            >
              <button
                className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors"
                style={{ fontFamily: "Poppins" }}
              >
                BRIGADES
              </button>
              {isUnitsOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg w-64" style={{ zIndex: 1000 }}>
                  {units.map((unit, idx) => (
                    <div key={idx}>
                      <a
                        key={idx}
                        href={unit.path ? unit.path : `/units/${unit.name
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                          .replace(/3-corps-/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-2 text-gray-800 hover:bg-[#DAA520] hover:text-black transition-colors duration-200 flex items-center h-12"
                      >
                        {unit.icon && (
                          <img
                            src={`./icons/${unit.icon}`}
                            alt={unit.name}
                            className="w-8 h-8 object-contain mr-3 self-center"
                          />
                        )}
                        <span className="text-sm font-bold self-center">{unit.name}</span>
                      </a>
                      {idx < units.length - 1 && <div className="border-t border-gray-800 mx-2 my-1"></div>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/records"
              className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors "
              style={{ fontFamily: "Poppins" }}
            >
              RECORDS
            </a>


            {/* Quick Links Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                clearTimeout(window.quickLinksTimeout);
                setIsQuickLinksOpen(true);
              }}
              onMouseLeave={() => {
                window.quickLinksTimeout = setTimeout(() => setIsQuickLinksOpen(false), 100);
              }}
            >
              <button
                className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors"
                style={{ fontFamily: "Poppins" }}
              >
                QUICK LINKS
              </button>

              {isQuickLinksOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg w-56 z-50">
                  {quickLinksItems.map((item, idx) => (
                    <div key={idx}>
                      <a
                        href={item.path}
                        target={item.path.startsWith('http') ? "_blank" : "_self"}
                        rel={item.path.startsWith('http') ? "noopener noreferrer" : undefined}
                        className="block px-4 py-3 text-gray-800 hover:bg-[#DAA520] hover:text-black transition-colors duration-200 flex items-center"
                      >
                        <img
                          src={item.icon}
                          alt={item.name}
                          className="w-8 h-8 object-contain mr-3"
                        />
                        <div className="font-bold text-sm">{item.name}</div>
                      </a>
                      {idx < quickLinksItems.length - 1 && <div className="border-t border-gray-800 mx-2 my-1"></div>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* MISC Dropdown */}

            <div
              className="relative"
              onMouseEnter={() => {
                clearTimeout(window.miscTimeout);
                setIsMiscOpen(true);
              }}
              onMouseLeave={() => {
                window.miscTimeout = setTimeout(() => setIsMiscOpen(false), 100);
              }}
            >
              <button
                className="px-2 sm:px-3 py-1 text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-white hover:bg-[#DAA520] hover:text-black rounded-md transition-colors"
                style={{ fontFamily: "Poppins" }}
              >
                MISC
              </button>

              {isMiscOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg w-60 z-50">
                  {miscItems.map((item, idx) => (
                    <div key={idx}>
                      <a
                        key={idx}
                        href={`${item.path.toLowerCase()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-3 text-gray-800 hover:bg-[#DAA520] hover:text-black transition-colors duration-200 flex items-start"
                      >
                        <div className="text-base flex-shrink-0 mr-3 mt-0.5">{item.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm">{item.name}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            {item.desc}
                          </div>
                        </div>
                      </a>
                      {idx < miscItems.length - 1 && <div className="border-t border-gray-800 mx-2 my-1"></div>}
                    </div>

                  ))}
                </div>

              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
};

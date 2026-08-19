var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState, useEffect } = React;
var { MapPin, Clock, Plane, Mountain, Users, ChevronDown, Info, Globe, Sparkles, Building2, Camera, ChevronRight, Flag } = LucideReact;


function DinjanInfo() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobile, setIsMobile] = useState(false);
  const [visibleStats, setVisibleStats] = useState(false);
  const [expandedSection, setExpandedSection] = useState(null);
  const [animatedStats, setAnimatedStats] = useState({
    population: 0,
    area: 0,
    elevation: 0,
    teaEstates: 0
  });

  // Historical images for Dinjan (using placeholders or generic tea/WWII/Military images)
  const historicalImages = [
    { id: 1, image: "./images/dinjan_airfield.jpg", caption: "Historic Dinjan Airfield", description: "A crucial base during World War II for 'The Hump' operations." },
    { id: 2, image: "./images/tea_gardens.jpg", caption: "Lush Tea Estates", description: "Dinjan is nestled within the heart of Assam's tea country." },
  ];

  // Check for mobile
  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Animate stats
  useEffect(() => {
    if (visibleStats) {
      const duration = 2000;
      const steps = 50;
      const interval = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setAnimatedStats({
          population: Math.floor(8038 * progress),
          area: Math.floor(15 * progress), // Approximate area for the T.E.
          elevation: Math.floor(106 * progress),
          teaEstates: Math.floor(12 * progress)
        });

        if (currentStep >= steps) clearInterval(timer);
      }, interval);

      return () => clearInterval(timer);
    }
  }, [visibleStats]);

  const quickFacts = {
    dinjan: [
      { icon: MapPin, label: "Coordinates", value: "27°30′N, 95°10′E", color: "emerald" },
      { icon: Mountain, label: "Elevation", value: "106m", color: "blue" },
      { icon: Building2, label: "District", value: "Dibrugarh, Assam", color: "amber" },
      { icon: Users, label: "Population", value: "~8,038", color: "purple" }
    ],
    assam: [
      { icon: Building2, label: "Capital", value: "Dispur", color: "teal" },
      { icon: Globe, label: "Area", value: "78,438 km²", color: "indigo" },
      { icon: Users, label: "Population", value: "~31 million", color: "rose" },
      { icon: MapPin, label: "Districts", value: "35", color: "orange" }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[40vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{
            backgroundImage: "url('./images/assambg.webp')",
            filter: 'brightness(0.7)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="inline-flex items-center gap-4 mb-4 animate-fadeInUp">
              <Sparkles className={`${isMobile ? 'w-12 h-12' : 'w-16 h-16'} text-emerald-400`} />
              <h1 className={`${isMobile ? 'text-5xl' : 'text-7xl'} font-bold`}>
                Dinjan
              </h1>
            </div>
            <p className={`${isMobile ? 'text-xl' : 'text-3xl'} font-light mb-2 animate-fadeInUp animation-delay-200`}>
              Gateway to Eastern Assam
            </p>
            <p className={`${isMobile ? 'text-base' : 'text-lg'} max-w-2xl mx-auto text-white/90 animate-fadeInUp animation-delay-400`}>
              The strategic military heart and tea-growing jewel of North-East India
            </p>

            {/* Animated Stats Bar */}
            <div
              className="mt-8 flex justify-center gap-8 animate-fadeInUp animation-delay-600"
              ref={(el) => {
                if (el && !visibleStats) {
                  const observer = new IntersectionObserver(
                    ([entry]) => {
                      if (entry.isIntersecting) setVisibleStats(true);
                    },
                    { threshold: 0.5 }
                  );
                  observer.observe(el);
                }
              }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">{animatedStats.population.toLocaleString()}</div>
                <div className="text-sm text-white/80">Population</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">{animatedStats.teaEstates}</div>
                <div className="text-sm text-white/80">Surrounding Tea Estates</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-400">{animatedStats.elevation}m</div>
                <div className="text-sm text-white/80">Elevation</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">Assam</div>
                <div className="text-sm text-white/80">State</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide">
            {['overview', 'places'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-semibold capitalize whitespace-nowrap transition-all border-b-3 ${activeTab === tab
                  ? 'text-emerald-600 border-emerald-600 bg-emerald-50'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:bg-gray-50'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Quick Facts Grid */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Info className="w-8 h-8 text-emerald-600" />
                Quick Facts
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Dinjan Facts */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-emerald-200">
                  <h3 className="text-xl font-bold text-emerald-700 mb-4">Dinjan</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {quickFacts.dinjan.map((fact, i) => (
                      <div
                        key={i}
                        className={`bg-${fact.color}-50 rounded-xl p-4 border border-${fact.color}-200 hover:shadow-md transition-all hover:scale-105`}
                      >
                        <fact.icon className={`w-6 h-6 text-${fact.color}-600 mb-2`} />
                        <p className="text-sm text-gray-600">{fact.label}</p>
                        <p className={`font-bold text-${fact.color}-700`}>{fact.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Assam Facts */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-teal-200">
                  <h3 className="text-xl font-bold text-teal-700 mb-4">Assam</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {quickFacts.assam.map((fact, i) => (
                      <div
                        key={i}
                        className={`bg-${fact.color}-50 rounded-xl p-4 border border-${fact.color}-200 hover:shadow-md transition-all hover:scale-105`}
                      >
                        <fact.icon className={`w-6 h-6 text-${fact.color}-600 mb-2`} />
                        <p className="text-sm text-gray-600">{fact.label}</p>
                        <p className={`font-bold text-${fact.color}-700`}>{fact.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6">
                <h2 className="text-2xl font-bold">About Dinjan</h2>
              </div>
              <div className="p-6">
                <div className={`prose max-w-none ${expandedSection === 'about' ? '' : 'line-clamp-4'}`}>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Dinjan is a significant township in the Dibrugarh district of Assam, renowned as a major
                    strategic and commercial hub in Eastern India. Tucked away in a pristine belt of tea
                    plantations, it is famously known as the headquarters of the 2 Mountain Division (Dao Division)
                    of the Indian Army. The name Dinjan is synonymous with the lush greenery and disciplined
                    military presence that characterises this region.
                  </p>
                  {expandedSection === 'about' && (
                    <div className="mt-4 space-y-4 animate-fadeIn">
                      <p className="text-gray-700 leading-relaxed">
                        Historically, Dinjan played a pivotal role during World War II. The Dinjan Airfield was a
                        critical staging ground for the United States Army Air Forces and the Royal Air Force,
                        serving as a vital link in the transport operations over "The Hump" to support Chinese forces
                        against Japanese expansion. Today, it remains a model of integration where the military
                        community and local tea workers coexist in a harmonious, vibrant landscape.
                      </p>
                      <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                        <h4 className="font-bold text-emerald-800 mb-2">Key Highlights</h4>
                        <ul className="space-y-2 text-gray-700">
                          <li className="flex items-start gap-2">
                            <ChevronRight className="w-5 h-5 text-emerald-600 mt-0.5" />
                            <span>Headquarters of the 2 Mountain Division</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ChevronRight className="w-5 h-5 text-emerald-600 mt-0.5" />
                            <span>Historic WWII Airfield location</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <ChevronRight className="w-5 h-5 text-emerald-600 mt-0.5" />
                            <span>Located in one of Assam's prime tea-growing regions</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setExpandedSection(expandedSection === 'about' ? null : 'about')}
                  className="mt-4 text-emerald-600 font-semibold hover:text-emerald-700 flex items-center gap-2"
                >
                  {expandedSection === 'about' ? 'Show Less' : 'Read More'}
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedSection === 'about' ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            <div className="space-y-8 animate-fadeIn">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-8 flex items-center gap-4">
                <Clock className="w-10 h-10 text-emerald-600" />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">
                  Historical Journey of Dinjan
                </span>
              </h2>

              {/* Timeline */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-emerald-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Historical Timeline</h3>
                <div className="space-y-6">
                  {[
                    { year: "1940s", event: "Dinjan Airfield becomes a critical WWII logistics hub", icon: Plane, color: "emerald" },
                    { year: "1942", event: "Staging ground for Allied operations over 'The Hump'", icon: Globe, color: "blue" },
                    { year: "Post-1947", event: "Continued significance in independent India's defense", icon: Flag, color: "orange" },
                    { year: "1960s", event: "Development of military infrastructure in eastern Assam", icon: Building2, color: "purple" },
                    { year: "Present", event: "Headquarters of HQ 2 Mountain Division", icon: Sparkles, color: "teal" }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="relative">
                        <div className={`w-14 h-14 bg-${item.color}-100 rounded-full flex items-center justify-center group-hover:bg-${item.color}-200 transition-colors shadow-md`}>
                          <item.icon className={`w-7 h-7 text-${item.color}-600`} />
                        </div>
                        {i < 4 && <div className="absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gray-300" />}
                      </div>
                      <div className="flex-1 py-1">
                        <h4 className="font-extrabold text-xl text-gray-900">{item.year}</h4>
                        <p className="text-gray-700 text-lg">{item.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'places' && (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <Camera className="w-8 h-8 text-emerald-600" />
              Places of Interest
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {historicalImages.map((place, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all">
                  <div className="h-48 overflow-hidden bg-gray-200">
                    <img
                      src={place.image}
                      alt={place.caption}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = './images/placeholder.jpg';
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 mb-2">{place.caption}</h3>
                    <p className="text-sm text-gray-600">{place.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out forwards; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .line-clamp-4 { display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}

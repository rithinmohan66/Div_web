var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { Globe, ShieldAlert, Newspaper } = LucideReact;


function Chinacorner() {
  // China News Data
  const chinaNews = [
    { id: 1, title: "PLA Activity in Eastern Sector", date: "2025-02-22", category: "Security" },
    { id: 2, title: "Infrastructure Development across LAC", date: "2025-02-20", category: "Infra" },
    { id: 3, title: "New Communication Towers in Tibet Region", date: "2025-02-18", category: "Tech" },
  ];

  // Myanmar News Data
  const myanmarNews = [
    { id: 1, title: "Border Security Situation Update", date: "2025-02-23", category: "Border" },
    { id: 2, title: "Developments in Sagaing Region", date: "2025-02-21", category: "Internal" },
    { id: 3, title: "FMR (Free Movement Regime) Monitoring", date: "2025-02-19", category: "Policy" },
  ];

  const NewsCard = ({ item, color }) => (
    <div className={`p-4 mb-3 border-l-4 bg-white shadow-sm hover:shadow-md transition-all ${color === 'red' ? 'border-red-500' : 'border-blue-500'}`}>
      <div className="flex justify-between items-start mb-1">
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${color === 'red' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
          {item.category}
        </span>
        <span className="text-xs text-gray-400">{item.date}</span>
      </div>
      <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">{item.title}</h4>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SimpleHeader />
      <BottomNavigation />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Main Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-emerald-900 flex items-center justify-center gap-3">
            <Newspaper className="w-10 h-10" />
            STRATEGIC NEWS CORNER
          </h1>
          <div className="h-1 w-32 bg-emerald-600 mx-auto mt-2 rounded-full"></div>
        </div>

        {/* News Containers Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* China News Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-red-700 to-red-500 p-5 flex items-center gap-3">
              <Globe className="text-white w-6 h-6" />
              <h2 className="text-xl font-bold text-white uppercase tracking-wider">China News</h2>
            </div>
            <div className="p-6 bg-gray-50/50" style={{ minHeight: '400px' }}>
              {chinaNews.map(item => <NewsCard key={item.id} item={item} color="red" />)}
              <button className="w-full mt-4 py-2 text-red-600 font-bold text-sm border-2 border-dashed border-red-200 rounded-lg hover:bg-red-50">
                View All China Updates
              </button>
            </div>
          </div>

          {/* Myanmar News Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-5 flex items-center gap-3">
              <ShieldAlert className="text-white w-6 h-6" />
              <h2 className="text-xl font-bold text-white uppercase tracking-wider">Myanmar News</h2>
            </div>
            <div className="p-6 bg-gray-50/50" style={{ minHeight: '400px' }}>
              {myanmarNews.map(item => <NewsCard key={item.id} item={item} color="blue" />)}
              <button className="w-full mt-4 py-2 text-blue-600 font-bold text-sm border-2 border-dashed border-blue-200 rounded-lg hover:bg-blue-50">
                View All Myanmar Updates
              </button>
            </div>
          </div>

        </div>

        
      </main>

      <SophisticatedFooter />
    </div>
  );
}



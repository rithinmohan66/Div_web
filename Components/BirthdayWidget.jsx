var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { useState, useEffect } = React;
var { Gift, Cake, Flower2 } = LucideReact;


function BirthdayWidget() {
  const [celebrations, setCelebrations] = useState({ birthdays: [], anniversaries: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load celebrations data
    fetch('./data/celebrations.json')
      .then(response => response.json())
      .then(data => {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        // Filter today's birthdays and anniversaries
        const todayBirthdays = data.birthdays.filter(bday => {
          const bdayDate = new Date(bday.date);
          return bdayDate.getMonth() === today.getMonth() && bdayDate.getDate() === today.getDate();
        });

        const todayAnniversaries = data.anniversaries.filter(anniv => {
          const annivDate = new Date(anniv.date);
          return annivDate.getMonth() === today.getMonth() && annivDate.getDate() === today.getDate();
        });

        setCelebrations({
          birthdays: todayBirthdays,
          anniversaries: todayAnniversaries
        });
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading celebrations:', error);
        setLoading(false);
      });
  }, []);

  const hasCelebrations = celebrations.birthdays.length > 0 || celebrations.anniversaries.length > 0;

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 h-full flex flex-col items-center justify-center relative overflow-hidden">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mb-3"></div>
        <p className="text-sm font-medium text-emerald-800">Checking for celebrations...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 h-full flex flex-col relative overflow-hidden">
      
      {/* Dynamic Background Effect matching WeatherWidget style */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-100 rounded-full blur-3xl"></div>
      </div>

      {/* Header matching WeatherWidget */}
      <div className="flex flex-col items-center mb-2 z-10">
        <h3 className="text-lg font-bold text-emerald-800 text-center flex items-center justify-center gap-2">
          {hasCelebrations ? "Today's Celebrations" : "Birthdays & Anniversaries"}
        </h3>
        <span className="text-xs text-emerald-600 font-medium">
          {hasCelebrations ? "🎉 Celebrate Your Comrades" : "No celebrations today"}
        </span>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto z-10 custom-scrollbar pr-1">
        {!hasCelebrations ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-2 pb-4">
            <Cake className="w-10 h-10 text-gray-300" />
            <p className="text-xs text-gray-500 font-medium">No birthdays or anniversaries today</p>
          </div>
        ) : (
          <div className="space-y-2">
            {/* Birthdays */}
            {celebrations.birthdays.map((bday, idx) => (
              <div
                key={`bday-${idx}`}
                className="bg-emerald-50 bg-opacity-90 rounded-lg p-2.5 flex items-center gap-3 border border-emerald-100 shadow-sm transition hover:bg-emerald-100/80"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <Cake className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-emerald-900 truncate">{bday.name}</div>
                  <div className="text-xs text-emerald-600 truncate">{bday.unit}</div>
                </div>
                <Gift className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              </div>
            ))}

            {/* Anniversaries */}
            {celebrations.anniversaries.map((anniv, idx) => (
              <div
                key={`anniv-${idx}`}
                className="bg-pink-50 bg-opacity-90 rounded-lg p-2.5 flex items-center gap-3 border border-pink-100 shadow-sm transition hover:bg-pink-100/80"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
                  <Flower2 className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-pink-900 truncate">{anniv.name}</div>
                  <div className="text-xs text-pink-600 truncate">
                    {anniv.type === 'wedding' ? 'Wedding Anniversary' : 'Formation Day'}
                    {anniv.unit && ` • ${anniv.unit}`}
                  </div>
                </div>
                <Gift className="w-4 h-4 text-pink-500 flex-shrink-0" />
              </div>
            ))}
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(16, 185, 129, 0.2);
          border-radius: 4px;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
          background: rgba(16, 185, 129, 0.4);
        }
      `}} />
    </div>
  );
}

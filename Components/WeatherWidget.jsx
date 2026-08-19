var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

// Custom CSS animations
const weatherStyles = `
  @keyframes rainDrop {
    0% { transform: translateY(-100px); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(400px); opacity: 0; }
  }
  
  @keyframes sunRays {
    0% { transform: rotate(0deg) scale(1); }
    50% { transform: rotate(180deg) scale(1.1); }
    100% { transform: rotate(360deg) scale(1); }
  }
  
  @keyframes cloudFloat {
    0% { transform: translateX(-10px); }
    50% { transform: translateX(10px); }
    100% { transform: translateX(-10px); }
  }
  
  @keyframes sunGlow {
    0% { box-shadow: 0 0 5px rgba(255, 193, 7, 0.5); }
    50% { box-shadow: 0 0 20px rgba(255, 193, 7, 0.8), 0 0 30px rgba(255, 152, 0, 0.6); }
    100% { box-shadow: 0 0 5px rgba(255, 193, 7, 0.5); }
  }
  
  .rain-drop {
    animation: rainDrop linear infinite;
  }
  
  .sun-rays {
    animation: sunRays 8s linear infinite;
  }
  
  .cloud-float {
    animation: cloudFloat 4s ease-in-out infinite;
  }
  
  .sun-glow {
    animation: sunGlow 2s ease-in-out infinite;
  }
`;

function WeatherWidget() {
  // Weather condition for dynamic background
  const weatherCondition = 'partly-cloudy'; // Options: 'sunny', 'rainy', 'cloudy', 'partly-cloudy'
  
  // Inject custom styles
  React.useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = weatherStyles;
    document.head.appendChild(styleSheet);
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);
  
  // Dynamic background styles based on weather
  const getWeatherBackground = (condition) => {
    const backgrounds = {
      'sunny': 'bg-gradient-to-br from-yellow-100 via-orange-50 to-yellow-100',
      'rainy': 'bg-gradient-to-br from-blue-100 via-gray-100 to-blue-200',
      'cloudy': 'bg-gradient-to-br from-gray-100 via-blue-50 to-gray-200',
      'partly-cloudy': 'bg-gradient-to-br from-blue-50 via-yellow-50 to-blue-100'
    };
    return backgrounds[condition] || backgrounds['partly-cloudy'];
  };

  return (
    <div className={`${getWeatherBackground(weatherCondition)} rounded-lg shadow-md p-4 border border-gray-200 h-full flex flex-col relative overflow-hidden`}>
      {/* Enhanced Animated Weather Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {weatherCondition === 'rainy' && (
          <div className="absolute inset-0">
            {/* Beautiful Rain Animation */}
            <div className="rain-drop absolute w-0.5 h-16 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full opacity-80" 
                 style={{left: '15%', animationDuration: '1s', animationDelay: '0s'}}></div>
            <div className="rain-drop absolute w-0.5 h-12 bg-gradient-to-b from-blue-300 to-blue-500 rounded-full opacity-70" 
                 style={{left: '25%', animationDuration: '1.2s', animationDelay: '0.2s'}}></div>
            <div className="rain-drop absolute w-0.5 h-14 bg-gradient-to-b from-blue-500 to-blue-700 rounded-full opacity-90" 
                 style={{left: '35%', animationDuration: '0.9s', animationDelay: '0.4s'}}></div>
            <div className="rain-drop absolute w-0.5 h-10 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full opacity-75" 
                 style={{left: '45%', animationDuration: '1.1s', animationDelay: '0.1s'}}></div>
            <div className="rain-drop absolute w-0.5 h-13 bg-gradient-to-b from-blue-300 to-blue-500 rounded-full opacity-85" 
                 style={{left: '55%', animationDuration: '1.3s', animationDelay: '0.3s'}}></div>
            <div className="rain-drop absolute w-0.5 h-11 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full opacity-80" 
                 style={{left: '65%', animationDuration: '1s', animationDelay: '0.5s'}}></div>
            <div className="rain-drop absolute w-0.5 h-15 bg-gradient-to-b from-blue-500 to-blue-700 rounded-full opacity-70" 
                 style={{left: '75%', animationDuration: '1.4s', animationDelay: '0.6s'}}></div>
            <div className="rain-drop absolute w-0.5 h-9 bg-gradient-to-b from-blue-300 to-blue-500 rounded-full opacity-85" 
                 style={{left: '85%', animationDuration: '1.1s', animationDelay: '0.8s'}}></div>
            
            {/* Rain puddle effects */}
            <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 opacity-30"></div>
          </div>
        )}
        
        {weatherCondition === 'sunny' && (
          <div className="absolute inset-0">
            {/* Beautiful Sun Animation */}
            <div className="absolute top-3 right-3 w-16 h-16 rounded-full bg-gradient-radial from-yellow-300 via-orange-300 to-yellow-400 sun-glow"></div>
            <div className="sun-rays absolute top-1 right-1 w-20 h-20 border-4 border-yellow-300 rounded-full opacity-40"></div>
            <div className="sun-rays absolute top-2 right-2 w-18 h-18 border-2 border-orange-300 rounded-full opacity-30" 
                 style={{animationDelay: '2s', animationDuration: '10s'}}></div>
            
            {/* Sun rays */}
            <div className="absolute top-0 right-8 w-1 h-8 bg-gradient-to-b from-yellow-300 to-transparent opacity-60 transform rotate-12"></div>
            <div className="absolute top-0 right-12 w-1 h-6 bg-gradient-to-b from-orange-300 to-transparent opacity-50 transform -rotate-12"></div>
            <div className="absolute top-8 right-0 w-8 h-1 bg-gradient-to-r from-yellow-300 to-transparent opacity-60 transform rotate-12"></div>
            <div className="absolute top-12 right-0 w-6 h-1 bg-gradient-to-r from-orange-300 to-transparent opacity-50 transform -rotate-12"></div>
          </div>
        )}
        
        {weatherCondition === 'cloudy' && (
          <div className="absolute inset-0">
            {/* Beautiful Cloud Animation */}
            <div className="cloud-float absolute top-1 right-6 w-14 h-7 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full opacity-70" 
                 style={{animationDelay: '0s', animationDuration: '6s'}}></div>
            <div className="cloud-float absolute top-2 right-12 w-10 h-5 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-full opacity-60" 
                 style={{animationDelay: '1s', animationDuration: '8s'}}></div>
            <div className="cloud-float absolute top-5 left-6 w-16 h-8 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full opacity-50" 
                 style={{animationDelay: '2s', animationDuration: '7s'}}></div>
            <div className="cloud-float absolute top-0 left-10 w-8 h-4 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 rounded-full opacity-65" 
                 style={{animationDelay: '0.5s', animationDuration: '9s'}}></div>
            <div className="cloud-float absolute top-7 right-4 w-12 h-6 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-full opacity-55" 
                 style={{animationDelay: '1.5s', animationDuration: '6.5s'}}></div>
            
            {/* Cloud shadows */}
            <div className="absolute top-3 right-8 w-12 h-5 bg-gray-400 rounded-full opacity-20 blur-sm"></div>
            <div className="absolute top-6 left-8 w-14 h-6 bg-gray-400 rounded-full opacity-15 blur-sm"></div>
          </div>
        )}
        
        {weatherCondition === 'partly-cloudy' && (
          <div className="absolute inset-0">
            {/* Beautiful Mixed Weather Animation */}
            {/* Sun */}
            <div className="absolute top-2 right-2 w-12 h-12 rounded-full bg-gradient-radial from-yellow-200 via-orange-200 to-yellow-300 sun-glow" 
                 style={{animationDuration: '3s'}}></div>
            <div className="sun-rays absolute top-0 right-0 w-16 h-16 border-2 border-yellow-200 rounded-full opacity-30" 
                 style={{animationDuration: '12s'}}></div>
            
            {/* Light Clouds */}
            <div className="cloud-float absolute top-4 right-8 w-10 h-5 bg-gradient-to-r from-white via-gray-100 to-white rounded-full opacity-60" 
                 style={{animationDelay: '0s', animationDuration: '8s'}}></div>
            <div className="cloud-float absolute top-1 left-8 w-12 h-6 bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 rounded-full opacity-40" 
                 style={{animationDelay: '2s', animationDuration: '10s'}}></div>
            <div className="cloud-float absolute top-6 right-12 w-8 h-4 bg-gradient-to-r from-white via-gray-50 to-white rounded-full opacity-50" 
                 style={{animationDelay: '1s', animationDuration: '7s'}}></div>
          </div>
        )}
      </div>
      {/* Header */}
      <div className="flex flex-col items-center mb-2">
        <h3 className="text-lg font-bold text-blue-800 text-center">Today's Weather</h3>
      </div>
      
      <div className="relative z-10">
        <div className="text-center mb-2">
          <div className="text-2xl font-bold text-blue-600 mb-1">26°C</div>
          <div className="text-blue-700 font-medium text-sm">Partly Cloudy</div>
          <div className="text-xs text-blue-600">Dinjan, Assam</div>
        </div>
        
        {/* Enhanced Weather Details Grid */}
        <div className="grid grid-cols-3 gap-1 mb-2">
          {/* Humidity */}
          <div className="bg-white bg-opacity-80 rounded-lg p-1 text-center">
            <div className="text-blue-600 text-xs">Humidity</div>
            <div className="font-semibold text-blue-800 text-xs">56%</div>
          </div>
          {/* Wind */}
          <div className="bg-white bg-opacity-80 rounded-lg p-1 text-center">
            <div className="text-blue-600 text-xs">Wind</div>
            <div className="font-semibold text-blue-800 text-xs">10 kph</div>
          </div>
          {/* Precipitation */}
          <div className="bg-white bg-opacity-80 rounded-lg p-1 text-center">
            <div className="text-blue-600 text-xs">Rain</div>
            <div className="font-semibold text-blue-800 text-xs">45%</div>
          </div>
        </div>
        
        {/* Secondary Weather Details */}
        <div className="grid grid-cols-2 gap-1 mb-2">
          <div className="bg-white bg-opacity-80 rounded-lg p-1 text-center">
            <div className="text-blue-600 text-xs">UV Index</div>
            <div className="font-semibold text-blue-800 text-xs">Low</div>
          </div>
          <div className="bg-white bg-opacity-80 rounded-lg p-1 text-center">
            <div className="text-blue-600 text-xs">Pressure</div>
            <div className="font-semibold text-blue-800 text-xs">1011 mBar</div>
          </div>
        </div>
        
        {/* Sunrise & Sunset Row */}
        <div className="grid grid-cols-2 gap-1">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 bg-opacity-90 rounded-lg p-1 text-center border border-yellow-200">
            <div className="text-yellow-600 text-xs mb-1">🌅 Sunrise</div>
            <div className="font-semibold text-yellow-800 text-xs">05:07 AM</div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 bg-opacity-90 rounded-lg p-1 text-center border border-purple-200">
            <div className="text-purple-600 text-xs mb-1">🌇 Sunset</div>
            <div className="font-semibold text-purple-800 text-xs">17:28 PM</div>
          </div>
        </div>
      </div>
    </div>
  );
}

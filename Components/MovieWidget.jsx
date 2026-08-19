var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function MovieWidget({ movieData, onShowTimings }) {
  // Use provided movie data (no fallback needed as it's always provided by wrapper)
  const data = movieData;

  return (
    <>
      <div className="bg-white rounded-xl shadow-md p-3 border border-gray-200 h-full">
        {/* Header */}
        <div className="text-center mb-3">
          <h3 className="text-xl font-extrabold text-purple-800">Movie of the Week</h3>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
          {/* Left: Poster */}
          <div
            className="relative min-h-[160px] rounded-lg overflow-hidden shadow-md cursor-pointer hover:shadow-lg transition-shadow duration-200"
            onClick={onShowTimings}
          >
            <img
              src={data.poster}
              alt={`${data.title} Movie Poster`}
              className="w-[300px] h-[200px] object-cover hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute top-1 right-1 bg-yellow-400 text-yellow-900 text-xs font-bold px-1.5 py-0.5 rounded-full shadow">
              ⭐ {data.rating}
            </div>
            {/* <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-200 flex items-center justify-center">
              <div className="opacity-0 hover:opacity-100 transition-opacity duration-200 bg-white bg-opacity-90 rounded-full p-3">
                <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </div>
            </div> */}
          </div>

          {/* Right: Details */}
          <div className="flex flex-col">
            <div className="font-bold text-purple-900 text-2xl mb-1">{data.title}</div>

            {/* Tags */}

            <div className="flex flex-wrap gap-1 mb-2">
              <span className="bg-purple-100 text-purple-700 px-2 py-0.5 text-lg rounded-full">{data.genre}</span>
              <span className="bg-blue-100 text-blue-700 px-2 py-0.5 text-lg rounded-full">{data.duration}</span>
              <span className="bg-green-100 text-green-700 px-2 py-0.5 text-lg rounded-full">{data.language}</span>
            </div>

            {/* Timings button */}
            <div className="mt-auto">
              <button
                onClick={onShowTimings}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-2 px-3 rounded-lg shadow-md hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 text-lg font-semibold tracking-wide"
              >
                Show Timings & Synopsis
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

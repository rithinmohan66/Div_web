var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function GOCProfile() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-3xl font-bold text-emerald-800 mb-4">GOC Profile</h1>
        <p className="text-lg text-gray-700 mb-6">
          The GOC Profile is now accessible through the "GOC Profile" tab on the home page.
        </p>
        <p className="text-gray-600">
          Please navigate back to the home page and click on the "GOC Profile" tab to view the profile.
        </p>
      </div>
    </div>
  );
}




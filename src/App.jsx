var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { BrowserRouter, HashRouter, Routes, Route } = ReactRouterDOM;

// When the page is opened directly from disk (file://), BrowserRouter cannot
// match file paths like "/D:/.../index.html" — use HashRouter so "#/..." works.
var AppRouter = (typeof location !== 'undefined' && location.protocol === 'file:')
  ? HashRouter
  : BrowserRouter;

function App() {
  return (
    <ErrorBoundary>
      <AppRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/*" element={<RouterApp />} />
          </Routes>
        </Layout>
      </AppRouter>
    </ErrorBoundary>
  );
}

var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;
var { Routes, Route } = ReactRouterDOM;

function RouterApp() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/goc-profile" element={<GOCProfile />} />
      <Route path="/tele-directory" element={<TeleDirectory />} />
      <Route path="/Chinacorner" element={<Chinacorner />} />
      <Route path="/photo-gallery" element={<PhotoGallery />} />
      <Route path="/external-links" element={<ExternalLinks />} />
      <Route path="/records" element={<Records />} />
      <Route path="/army-portal" element={<ExternalLinks />} />
      <Route path="/commands" element={<ExternalLinks />} />
      <Route path="/branches" element={<ExternalLinks />} />
      <Route path="/formation" element={<ExternalLinks />} />
      <Route path="/record" element={<Records />} />
    </Routes>
  );
}

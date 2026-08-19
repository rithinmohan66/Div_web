var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

function LazyLoadWrapper({ children, rootMargin = '300px' }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { rootMargin });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={domRef} className="w-full h-full relative">
      {isVisible ? children : null}
    </div>
  );
}

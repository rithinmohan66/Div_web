var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

const leaders = [
  { name: "Maj Gen M S Pathania", tenure: "15 Nov 1962 – 20 Feb 1963" },
  { name: "Maj Gen J S Aurora", tenure: "21 Feb 1963 – 16 Nov 1964" },
  { name: "Maj Gen Satinder Singh", tenure: "17 Nov 1964 – 16 Feb 1966" },
  { name: "Maj Gen S Nantia", tenure: "17 Feb 1966 – 30 Oct 1966" },
  { name: "Maj Gen Kasraj, PVSM", tenure: "12 Oct 1996 – 06 Jun 1969" },
  { name: "Maj Gen Sapinto, AVSM", tenure: "14 Jun 1969 – 30 Apr 1970" },
  { name: "Maj Gen Ram Singh", tenure: "09 May 1970 – 04 Jun 1971" },
  { name: "Maj Gen G C Nagra", tenure: "11 Jul 1971 – 28 Jul 1974" },
  { name: "Maj Gen B Singh, PVSM", tenure: "06 Aug 1974 – Jul 1976" },
  { name: "Maj Gen N S Cheema", tenure: "28 Jul 1976 – 10 Feb 1977" },
  { name: "Maj Gen G S Jaswal", tenure: "15 Feb 1977 – 02 Dec 1978" },
  { name: "Maj Gen N C Khanna", tenure: "29 Jan 1979 – 11 Sep 1980" },
  { name: "Maj Gen M Mayadas, PVSM", tenure: "16 Sep 1980 – 11 Sep 1982" },
  { name: "Maj Gen R N Mahajan, PVSM, VSM", tenure: "15 Oct 1982 – 09 Dec 1984" },
  { name: "Maj Gen Vijay Madan, PVSM, VSM", tenure: "01 Jan 1985 – 21 Aug 1986" },
  { name: "Maj Gen B S Malik", tenure: "27 Aug 1986 – 14 Mar 1988" },
  { name: "Maj Gen S P Jhingon, KC, VSM", tenure: "12 May 1988 – 21 Dec 1989" },
  { name: "Maj Gen Ravieipe, PVSM, AVSM", tenure: "07 Jan 1990 – 04 May 1991" },
  { name: "Maj Gen H M Khanna, PVSM, AVSM, YSM", tenure: "09 May 1991 – 23 Oct 1992" },
  { name: "Maj Gen C S Nugyal, PVSM, UYSM", tenure: "01 Nov 1992 – 25 Apr 1994" },
  { name: "Maj Gen Gurkukh J H", tenure: "01 Apr 1994 – 21 Mar 1996" },
  { name: "Maj Gen J R Mukherjee, PVSM, AVSM, SM, VSM", tenure: "27 Mar 1996 – 30 Sep 1997" },
  { name: "Maj Gen Ashok Chaki", tenure: "05 Oct 1997 – 10 Nov 2000" },
  { name: "Maj Gen Madan Gopal, PVSM, AVSM", tenure: "18 Dec 2000 – 07 Mar 2002" },
  { name: "Maj Gen H S Batra, AVSM, VSM", tenure: "27 Mar 2002 – 10 Jan 2004" },
  { name: "Maj Gen P S Rana, VSM", tenure: "15 Jan 2004 – 19 Apr 2005" },
  { name: "Maj Gen S Ashoka Rao, VSM", tenure: "26 Apr 2005 – 22 Aug 2006" },
  { name: "Maj Gen N C Marwah, AVSM", tenure: "24 Aug 2006 – 08 Dec 2007" },
  { name: "Maj Gen Jatinder Singh, AVSM, SM", tenure: "10 Dec 2007 – 07 Feb 2009" },
  { name: "Maj Gen B S Sachar, SM, VSM", tenure: "09 Feb 2009 – 05 May 2010" },
  { name: "Maj Gen G S Katoch, AVSM, VSM", tenure: "06 May 2010 – 14 Sep 2011" },
  { name: "Maj Gen Rajiv Narayanan", tenure: "15 Sep 2011 – 03 Dec 2012" },
  { name: "Maj Gen Ashok Ambre, SM", tenure: "04 Dec 2012 – 31 Dec 2013" },
  { name: "Maj Gen D V S Rana AVSM, SM, VSM", tenure: "01 Jan 2014 – 26 Mar 2015" },
  { name: "Maj Gen Sandeep Sharma, VSM", tenure: "27 Mar 2015 – 04 Jun 2016" },
  { name: "Maj Gen Ananta Bhuyan, VSM", tenure: "05 Jun 2016 – 04 Sep 2017" },
  { name: "Maj Gen Gajinder Singh", tenure: "05 Sep 2017 – 13 Nov 2018" },
  { name: "Maj Gen Rajendra Sachdev", tenure: "14 Nov 2018 – 19 Nov 2019" },
  { name: "Maj Gen Sanjeev Chauhan, YSM", tenure: "20 Nov 2019 – 29 Dec 2020" },
  { name: "Maj Gen D S Kushwah, SM", tenure: "31 Dec 2020 – 31 Aug 2022" },
  { name: "Maj Gen M S Bains, SC, VSM, SM", tenure: "01 Sep 2022 – 12 Nov 2023" },
  { name: "Maj Gen V S Deshpande", tenure: "13 Nov 2023 – 31 Aug 2025" },
  { name: "Maj Gen R S Chandel", tenure: "01 Sep 2025 – Till date" }
];

const images = Array.from({ length: 43 }, (_, i) =>
  `./images/our_torchbearers/${String(i + 1).padStart(2, "0")}.jpg`
);

// --- Memoized Sub-components to prevent re-renders during slider autoplay ---

const TorchbearersHero = React.memo(() => (
  <header className="hero">
    <div className="hero-overlay">
      <h1>THE TORCH BEARERS - DAO DIVISION</h1>
      <p>Remembering the Leaders of the Past</p>
    </div>
  </header>
));

const TorchbearersGrid = React.memo(({ images, leaders }) => (
  <section className="cards-grid">
    {images.map((src, i) => (
      <div className="card" key={i}>
        <div className="img-container">
          <img
            src={src}
            loading={i < 6 ? "eager" : "lazy"}
            decoding="async"
            fetchpriority={i < 6 ? "high" : "low"}
            alt={leaders[i]?.name || `Leader ${i + 1}`}
            onLoad={(e) => e.target.classList.add("loaded")}
          />
        </div>
        <div className="card-text">
          <h3>{leaders[i]?.name || `Leader Name ${i + 1}`}</h3>
          <span>{leaders[i]?.tenure || "Year Info"}</span>
        </div>
      </div>
    ))}
  </section>
));

const TorchbearersSlider = React.memo(({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Autoplay functionality moved here
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000); // 2 seconds for a better view

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = React.useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = React.useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goToSlide = React.useCallback((i) => {
    setCurrentIndex(i);
  }, []);

  const slideIndices = React.useMemo(() => [
    (currentIndex - 2 + images.length) % images.length,
    (currentIndex - 1 + images.length) % images.length,
    currentIndex,
    (currentIndex + 1) % images.length,
    (currentIndex + 2) % images.length
  ], [currentIndex, images.length]);

  return (
    <section className="slider-section">
      <div className="slider-container">
        {slideIndices.map((i) => {
          const src = images[i];
          let className = "slide";
          if (i === currentIndex) {
            className += " active";
          } else if (i === (currentIndex - 1 + images.length) % images.length) {
            className += " prev-1";
          } else if (i === (currentIndex - 2 + images.length) % images.length) {
            className += " prev-2";
          } else if (i === (currentIndex + 1) % images.length) {
            className += " next-1";
          } else if (i === (currentIndex + 2) % images.length) {
            className += " next-2";
          }

          return (
            <img
              key={i}
              src={src}
              className={className}
              decoding="async"
              fetchpriority={i === currentIndex ? "high" : "low"}
              alt={`leader-${i}`}
            />
          );
        })}
      </div>

      <div className="slider-nav">
        <button className="slider-btn" onClick={prevSlide}>
          &#10094;
        </button>
        <button className="slider-btn" onClick={nextSlide}>
          &#10095;
        </button>
      </div>

      <div className="slider-dots">
        {images.map((_, i) => (
          <div
            key={i}
            className={`dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(i)}
          />
        ))}
      </div>
    </section>
  );
});

const Torchbearers = () => {
  const containerRef = useRef(null);

  const scrollToTop = React.useCallback(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="torchbearers-container" ref={containerRef}>
      <div className="fixed-bg-overlay"></div>

      <TorchbearersHero />

      {/* SLIDER - Isolated state */}
      <TorchbearersSlider images={images} />

      <TorchbearersGrid images={images} leaders={leaders} />

      {/* Back to Top */}
      <button id="backToTopModal" onClick={scrollToTop}>
        ↑
      </button>
    </div>
  );
};

Torchbearers;

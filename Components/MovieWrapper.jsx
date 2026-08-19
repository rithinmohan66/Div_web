var { useState, useEffect, useRef, useCallback, useMemo, useContext, useReducer, useLayoutEffect, memo, lazy, Suspense } = React;

// Centralized movie data - Update this section to change movie information
const MOVIE_DATA = {
  title: "DHURANDHAR THE REVENGE",
  poster: "./images/movie.webp",
  rating: "8.6",
  genre: "Action/Thriller",
  duration: "3h 50m (28 Mar - 01 Apr)",
  language: "Hindi",
  director: "Aditya Dhar",
  releaseDate: "2026-03-19",
  cast: [
    { "name": "Ranveer Singh", "role": "Hamza Ali Mazari / Jazkirat Singh Rangi" },
    { "name": "Akshaye Khanna", "role": "Rehman Dakait" },
    { "name": "Sanjay Dutt", "role": "S P Choudhary Aslam" },
    { "name": "Arjun Rampal", "role": "Major Iqbal" },
    { "name": "Madhavan", "role": "Ajay Sanyal" },
    { "name": "Yami Gautam", "role": "Shazia Bano" },
    { "name": "Sara Arjun", "role": "Yalina Jamali" }
  ],
  synopsis: "Jaskirat Singh Rangi descends deeper into his alias as Hamza Ali Mazari, rising through Karachi's criminal hierarchy to claim the feared title 'Sher-e-Baloch' while balancing loyalty, betrayal, and survival in a ruthless underworld.",
  additionalInfo: {
    cinematography: "Vikash Nowlakha",
    music: "Shashwat Sachdev",
    production: "Jyoti Deshpande, Aditya Dhar, Lokesh Dhar",
    certification: "UA"
  },
  showTimings: {
    friday: ["1430h", "1830h"],
    saturday: ["1430h", "1830h"],
    sunday: ["1000h", "1430h", "1830h"],
    monday: ["1830h"],
    tuesday: null,
    wednesday: ["1900h (English)"],
    thursday: null
  }
};

function MovieWrapper() {
  const [showTimings, setShowTimings] = useState(false);

  return (
    <>
      <MovieWidget
        movieData={MOVIE_DATA}
        onShowTimings={() => setShowTimings(true)}
      />

      <MovieTimingsModal
        showTimings={showTimings}
        setShowTimings={setShowTimings}
        movieData={MOVIE_DATA}
      />
    </>
  );
}

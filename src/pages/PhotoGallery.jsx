var { useNavigate } = ReactRouterDOM;
var { Camera, ChevronLeft } = LucideReact;
const lightGallery = window.lightGallery;

const photoNames = Array.from({ length: 5 }, (_, i) => `${i + 1}.webp`);
const localItems = photoNames.map((name) => ({
  src: `./images/photo_gallery/${name}`,
  srct: `./images/photo_gallery/${name}`,
  title: ''
}));

function PhotoGallery() {
  const navigate = useNavigate();
  const galleryRef = useRef(null);

  useEffect(() => {
    if (!galleryRef.current || !lightGallery) return;
    const lg = lightGallery(galleryRef.current, {
      speed: 500,
      plugins: [lgThumbnail, lgZoom],
    });
    return () => lg.destroy(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col relative overflow-hidden">
      <SimpleHeader />
      <BottomNavigation />

      {/* Header Bar */}
      <div className="pt-10 pb-6 px-10 text-center relative z-10">
        <button
          onClick={() => navigate(-1)}
          className="absolute left-4 md:left-10 top-12 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group z-20"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </button>

        <div className="flex items-center justify-center gap-3 mb-4">
          <Camera className="text-emerald-600 w-8 h-8" />
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic text-gray-900">
            Photo Gallery
          </h1>
        </div>
        <p className="text-gray-600 max-w-lg mx-auto text-sm">
          Explore our digital heritage record through this curated mosaic archive.
        </p>
      </div>

      {/* Gallery Container */}
      <div className="flex-1 overflow-y-auto px-4 md:px-10 pb-20">
        <div
          id="lightgallery"
          ref={galleryRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-4"
        >
          {localItems.map((item, index) => (
            <a href={item.src} key={index} className="gallery-item block overflow-hidden rounded-lg cursor-pointer">
              <img
                alt={item.title}
                src={item.src}
                className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <SophisticatedFooter />
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';

export function Carousel({ company }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [itemsPerView, setItemsPerView] = useState(3);

  const maxIndex = Math.max(0, companies.length - itemsPerView);
  
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    }

    handleResize(); 
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    async function getCompanies() {
      try {
        const response = await fetch("/api/companies");
        const data = await response.json();
        setCompanies(data);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    }

    getCompanies();
  }, []);

  // Auto-play
  useEffect(() => {
    if (!isPaused && companies.length > itemsPerView) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= maxIndex) return 0;
          return prev + 1;
        });
      }, 2500);

      return () => clearInterval(interval);
    }
  }, [isPaused, maxIndex, companies.length, itemsPerView]);

  if (loading) {
    return (
      <div className="flex items-center justify-center bg-fond py-20">
        <p className="text-gris font-body">Chargement...</p>
      </div>
    );
  }

  if (companies.length === 0) {
    return (
      <div className="flex items-center justify-center bg-fond py-20">
        <p className="text-gris font-body">Aucune entreprise disponible</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center bg-fond">
      <div 
        className="relative w-full max-w-7xl mt-[5vh] mb-[15vh] overflow-hidden rounded-lg px-12"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Carousel */}
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out py-8"
          style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView + 1.33)}%)` }}
        >
          {companies.map((comp) => (
            <div
              key={comp.id}
              className="bg-gris flex-shrink-0 rounded-lg flex items-center justify-center"
              style={{ width: `calc(${100 / itemsPerView}% - 1rem)` }}
            >
              <div className="h-full flex flex-col justify-between text-center text-white p-6">
                <div className='flex flex-col h-[90%]'>
                  <img className="mx-auto h-1/2" src={comp.logo} alt="" />
                  <h2 className="h-1/4 text-3xl text-fond font-heading mb-3 mt-5">{comp.name}</h2>
                  <p className="h-1/4 w-full">{ comp.offers_count } offre{ comp.offers_count > 1 ? "s" : ""} publiée{ comp.offers_count > 1 ? "s" : ""}</p>
                </div>
                <button onClick={() => window.location = "/company/" + comp.id} className="hover:scale-105 font-body mt-5 px-5 py-2 rounded-lg text-fond bg-orange transition">
                  Plus d'infos
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* Indicateurs */}
        {companies.length > itemsPerView && (
          <div className="absolute bottom-1 mt-10 left-1/2 -translate-x-1/2 flex gap-2">
            {[...Array(maxIndex + 1)].map((_, index) => (
              <button
                key={index}
                aria-label="bouton sélection carousel"
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentIndex ? 'bg-orange' : 'bg-gris'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
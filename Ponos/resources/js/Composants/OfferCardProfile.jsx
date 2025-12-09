export function OfferCardProfile({ offer, setDisplayedApplications }) {

  return (
    <div className="hover:scale-105 transition border bg-white border-noir p-2 rounded-2xl flex flex-col justify-between">
      <div>
        <p className="text-center text-orange font-bold">
            {offer.type}
        </p>
        <p className="text-center text-noir font-bold">
            {offer.name}
        </p>
      </div>
      <div>
        <button className="hover:scale-105 transition flex text-fond bg-gris py-1 px-3 w-6/10 rounded-md font-heading mb-2 mt-5 mx-auto"
        onClick={() => window.location = "/offer/" + offer.id }>
            Voir l'offre
        </button>
        <button className="hover:scale-105 transition flex text-fond bg-gris py-1 px-3 w-8/10 rounded-md font-heading mb-2 mx-auto"
        onClick={() => setDisplayedApplications(offer.id)}>
            Voir les candidats
        </button>
      </div>
    </div>
  )
};
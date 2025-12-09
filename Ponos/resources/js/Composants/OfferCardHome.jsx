export function OfferCardHome({ offer }) {
  const formattedDate = (new Date(offer.date)).toLocaleDateString("fr-FR", { day: '2-digit', month: '2-digit', year: 'numeric' });

  return (
    <div className="hover:shadow-2xl w-full transition rounded-md border border-gris bg-white flex flex-col md:flex-row mt-5 mb-5">
        <div className="flex md:w-1/4 bg-white border border-gris m-5 p-3 rounded-md w-[calc(100%-2.5rem)]">
          <img src={offer.logo} alt="Logo skynet" className="w-full m-auto"></img>
        </div>
        <div className="flex flex-col p-5 md:w-3/4 w-[calc(100%-2.5rem)]">
            <p className="text-orange font-bold font-body mb-2">{ offer.type }</p>
            <p className="text-noir font-bold font-body">{ offer.name }</p>
            <p className="text-gris font-body">Posté le { formattedDate } par {offer.company_name}</p>
            <p className="text-noir font-body mt-2 inline-flex"><img
                        src="img/localisation.svg"
                        alt="download icon"
                        className="w-5 h-5 mr-2"
                    />{ offer.address }</p>
        </div>
        <div className="flex flex-col w-full mb-10 md:mb-0 items-center md:items-end justify-center">
          <button onClick={() => window.location = "/offer/" + offer.id} className="hover:scale-105 transition font-heading bg-gris rounded-xl p-2 md:p-5 pr-8 pl-8 mr-0 md:mr-5 text-fond w-fit">Voir l'offre</button>
        </div>
    </div>
  )
};
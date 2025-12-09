export function OfferCard({ offer }) {
  const formattedDate = (new Date(offer.date)).toLocaleDateString("fr-FR", { day: '2-digit', month: '2-digit', year: 'numeric' });

  return (
    <div className="hover:shadow-2xl transition rounded-md bg-white flex flex-col md:flex-row w-full lg:w-[calc(50%-20px)]">
        <div className="rounded-md w-full md:w-1/4 bg-gris py-8 md:py-0 flex">
          <div className="w-3/4 md:w-1/2 h-full md:h-1/2 m-auto flex bg-white rounded-md">
            <img src={ offer.logo } alt="Logo entreprise" className="w-3/4 m-auto"></img>
          </div>
        </div>
        <div className="flex flex-col p-5 w-full md:w-3/4 items-center md:items-end">
            <h4 className="w-full">{ offer.name }</h4>
            <p className="w-full">{ offer.sector }</p>
            <p className="w-full">{ offer.salary }€ Annuel BRUT</p>
            <p className="w-full">{ offer.type }</p>
            <p className="w-full">Offre publiée le { formattedDate } par { offer.company_name }</p>
            <button className="transition hover:scale-105 font-heading bg-gris mt-5 md:mt-0 rounded-xl p-2 text-fond" onClick={() => window.location = "/offer/" + offer.id }>Voir l'offre</button>
        </div>
    </div>
  )
};
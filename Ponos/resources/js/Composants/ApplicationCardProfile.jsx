export function ApplicationCardProfile({ application }) {

  return (
    <div className="hover:scale-105 transition border bg-white border-noir p-2 rounded-2xl">
        <div className="flex bg-white border border-noir m-5 p-3 rounded-2xl">
            <img
                src={application.company_logo}
                alt={application.company_name}
                className="w-1/2 m-auto"
            ></img>
        </div>
        <p className="text-center text-orange font-bold">
            {application.offer_type}
        </p>
        <p className="text-center text-noir font-bold">
            {application.offer_name}
        </p>
        <p className="text-center text-noir font-bold">
            Statut : { application.status }
        </p>
        <p className="text-center text-violet font-bold mb-5">
            Chez {application.company_name}
        </p>
        <button className="hover:scale-105 transition flex text-fond bg-gris py-1 px-3 w-1/2 rounded-md font-heading mb-5 mx-auto"
        onClick={() => window.location = "/offer/" + application.offer_id}>
            Voir l'offre
        </button>
    </div>
  )
};
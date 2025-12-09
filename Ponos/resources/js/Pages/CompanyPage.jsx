import { useEffect, useState } from "react";
import { Header } from "../Composants/Header";
import { Footer } from "../Composants/Footer";
import { ArrowLeft, MapPin, Users, Briefcase } from "lucide-react";
import { Head } from "@inertiajs/react";

export default function CompanyPage({ id }) {
  const [company, setCompany] = useState({name : ""});
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    async function getCompany() {
      try
      {
        const response = await fetch("/api/company/" + id);
        const data = await response.json();
        setCompany(data[0] || data);
        
        const offersResponse = await fetch("/api/companyOffers/" + id);
        const offersData = await offersResponse.json();
        setOffers(offersData || []);
      }
      catch (error)
      {
        console.log("Erreur:", error);
      }
    }
    getCompany();
  }, []);

  return (
    <div className="flex flex-col items-center bg-fond min-h-screen">
      <Head title={"Ponos - " + company.name} />
      <Header />

      <main className="w-full bg-fond">
        <section aria-label="Bandeau entreprise">
          <div
            className="relative mb-[5vh] w-full pt-[10vh] pb-[10vh]"
            style={{
              backgroundImage: "url(/img/bandeauViolet.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="mx-auto w-[92%] max-w-[1100px] py-6">
              <button
                type="button"
                className="absolute top-6 left-8 flex items-center gap-2 text-slate-800 text-sm font-heading hover:underline transition duration-200"
                onClick={() => window.location ="/companies"}
              >
                <ArrowLeft size={15} />
                Retourner à la liste des entreprises
              </button>

              {/* Layout centré */}
              <div className="flex flex-col items-center text-center gap-6">
                <div className="bg-white rounded-xl ring-1 ring-slate-200 w-[120px] h-[120px] flex items-center justify-center">
                  <img
                    src={company.logo}
                    alt={`Logo ${company.name}`}
                    className="w-20 h-20 object-contain rounded-md"
                  />
                </div>

                <div className="flex flex-col items-center">
                  <h1 className="text-4xl font-bold mb-3">{company.name}</h1>
                  <p className="text-slate-700 text-lg mb-2">{company.domain}</p>
                  <p className="inline-flex items-center text-slate-600">
                    <MapPin size={18} className="mr-2" />
                    {company.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Informations entreprise" className="mx-auto w-[92%] max-w-[1100px] mb-12 bg-fond ">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <p className="font-bold text-xl mb-4">
              À propos de "{company.name}"
            </p>
            <p className="text-slate-700 leading-relaxed mb-6">
              {company.description}
            </p>

            
          </div>
        </section>

        <section aria-label="Offres d'emploi" className="bg-fond py-12">
          <div className="mx-auto w-[92%] max-w-[1100px]">
            <h2 className="text-2xl font-bold px-8 mb-6">
              Postes ouverts chez "{company.name}" :
            </h2>
            
            <div className="space-y-4 px-8">
              {offers.length > 0 ? (
                offers.map((offer) => (
                  <div
                    key={offer.id}
                    className="bg-slate-50 rounded-lg p-6 shadow-sm hover:shadow-md transition duration-200 border border-slate-200"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="bg-white rounded-lg w-16 h-16 flex items-center justify-center flex-shrink-0 mx-auto mt-5 md:mt-0">
                          <img
                            src={offer.logo || company.logo}
                            alt={`Logo ${offer.name}`}
                            className="w-12 h-12 object-contain"
                          />
                        </div>
                        
                        <div>
                          <span className="inline-block text-xs text-orange font-bold mb-1">
                            
                          </span>
                          <h3 className="font-bold text-lg mb-1">{offer.name}</h3>
                          <p className="text-slate-600 text-sm font-bold flex items-center gap-2">
                            
                            {offer.address}
                          </p>
                        </div>
                      </div>
                      
                      <button className="px-6 py-2 rounded-full font-heading text-white bg-[#3f4a54] text-sm hover:opacity-90 active:scale-95 transition duration-200 whitespace-nowrap">
                        Voir l'offre
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 text-center py-8">
                  Aucune offre disponible actuellement
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
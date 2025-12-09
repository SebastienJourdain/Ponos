import { useEffect, useState } from "react";
import { CompanyCard } from "../Composants/CompanyCard.jsx"
import { SearchBar } from "../Composants/SearchBar.jsx";
import { LoadingScreen } from "../Composants/LoadingScreen.jsx";
import { Header } from "../Composants/Header.jsx";
import { Footer } from "../Composants/Footer.jsx";
import { Head } from "@inertiajs/react";

export default function CompaniesPage() {
  //Définition d'un state pour contenir la liste de toutes les entreprises affichées sur la page
  const [companies, setCompanies] = useState([]);
  const [chargement, setChargement] = useState(true);

  //Fonction callback appelée quand on clique sur "Rechercher" dans la SearchBar
  async function callbackSearchBar(e, params)
  {
    //Empêche le reload
    e.preventDefault();

    try
    {
      //Constitue l'url du fetch pour y ajouter les filtres
      let url = "/api/companies";
      if (params.keyWord != "") url += "?keyWord=" + params.keyWord;
      if (params.keyWord != "" && params.location != "") url += "&location=" + params.location;
      else if (params.location != "") url += "?location=" + params.location;

      setChargement(true);
      //Appelle l'API avec le fetch pour récupérer les entreprises
      const rep = await fetch(url);
      //Récupère l'objet json contenu dans la réponse
      const data = await rep.json();
      //Set l'objet data dans le sate companies
      setCompanies(data);
      setChargement(false);
    }
    catch (err)
    {
      setChargement(false);
      console.log(err);
    }
  };

  //Fonction lancée au chargement de la page pour récupérer toutes les entreprises
  useEffect(() => {
    async function loadCompanies()
    {
      try
      {
        setChargement(true);
        const rep = await fetch("/api/companies");
        const data = await rep.json();
        setCompanies(data);
        setChargement(false);
      }
      catch (err)
      {
        setChargement(false);
        console.log(err);
      }
    };
    
    loadCompanies();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <Head title="Ponos - Liste entreprises" />
      <Header />
      <div className="min-h-screen w-full bg-fond font-body px-5 md:px-20">
        <h1 className="text-center text-4xl md:text-6xl text-noir font-body">Tous les recruteurs présents sur <strong className="font-heading text-gris">Ponos</strong></h1>
        <SearchBar callback={callbackSearchBar} />
        <div className="my-20">
          <section>
            <h3>{ companies.length == 0 ? "Aucun" : companies.length} recruteur{companies.length > 1 ? "s" : ""} correspond{companies.length > 1 ? "ent" : ""} à votre recherche</h3>
          </section>
          <section id="companies-list" className="mt-10 flex flex-wrap gap-10">
            { chargement ? <LoadingScreen/> : 
              companies.length > 0 ? companies.map((company) => ( <CompanyCard key={company.id} company={company} /> )) :
              <p className="w-full text-center text-2xl mt-20">Aucune entreprise ne correspond à votre recherche</p> }
          </section>
        </div>
      </div>
      <Footer />
    </div>
  )
}
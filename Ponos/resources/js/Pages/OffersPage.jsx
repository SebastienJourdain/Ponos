import { useEffect, useState } from "react";
import { SearchBar } from "../Composants/SearchBar.jsx";
import { LoadingScreen } from "../Composants/LoadingScreen.jsx";
import { OfferCard } from "../Composants/OfferCard.jsx";
import { Header } from "../Composants/Header.jsx";
import { Footer } from "../Composants/Footer.jsx";
import { Head } from "@inertiajs/react";

export default function OffersPage() {
  //Définition d'un state pour contenir la liste de toutes les offres affichées sur la page
  const [offers, setOffers] = useState([]);
  const [chargement, setChargement] = useState(true);

  //Fonction callback appelée quand on clique sur "Rechercher" dans la SearchBar
  async function callbackSearchBar(e, params)
  {
    //Empêche le reload
    e.preventDefault();

    try
    {
      //Constitue l'url du fetch pour y ajouter les filtres
      let url = "/api/offers";
      if (params.keyWord != "") url += "?keyWord=" + params.keyWord;
      if (params.keyWord != "" && params.location != "") url += "&location=" + params.location;
      else if (params.location != "") url += "?location=" + params.location;

      setChargement(true);
      //Appelle l'API avec le fetch pour récupérer les offres
      const rep = await fetch(url);
      //Récupère l'objet json contenu dans la réponse
      const data = await rep.json();
      //Set l'objet data dans le sate offers
      setOffers(data);
      setChargement(false);
    }
    catch (err)
    {
      setChargement(false);
      console.log(err);
    }
  };

  //Fonction lancée au chargement de la page pour récupérer toutes les offres
  useEffect(() => {
    async function loadOffers()
    {
      try
      {
        setChargement(true);
        const rep = await fetch("/api/offers");
        const data = await rep.json();
        setOffers(data);
        setChargement(false);
      }
      catch (err)
      {
        setChargement(false);
        console.log(err);
      }
    };
    
    loadOffers();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <Head title="Ponos - Liste d'offres" />
      <Header />
      <div className="min-h-screen w-full bg-fond font-body px-5 md:px-20">
            <h1 className="text-center text-4xl md:text-6xl text-noir font-body">Annonces de jobs <strong className="font-heading text-gris">Ponos</strong></h1>
            <SearchBar callback={callbackSearchBar} />
            <div className="my-20">
                <section>
                    <h3>{ offers.length == 0 ? "Aucune" : offers.length } offre{offers.length > 1 ? "s" : ""} correspond{offers.length > 1 ? "ent" : ""} à votre recherche</h3>
                </section>
                <section id="companies-list" className="mt-10 flex flex-wrap gap-10">
                    { chargement ? <LoadingScreen/> : 
                      offers.length > 0 ? offers.map((offer) => (<OfferCard key={offer.id} offer={offer} />)) :
                      <p className="w-full text-center text-2xl mt-20">Aucune offre ne correspond à votre recherche</p>}
                </section>
            </div>
        </div>
        <Footer />
    </div>
  )
}
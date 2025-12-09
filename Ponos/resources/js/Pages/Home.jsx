import React, { useState, useEffect } from "react";
import { Head } from "@inertiajs/react";
import { Header } from "../Composants/Header";
import { Footer } from "../Composants/Footer";
import { Carousel } from "../Composants/Carousel";
import { SearchBar } from "../Composants/SearchBar";
import { OfferCardHome } from "../Composants/OfferCardHome";
import { LoadingScreen } from "../Composants/LoadingScreen";

export default function Home({ appName }) {
    const [offers, setOffers] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [Noffers, setNOffers] = useState(0);

    //Fonction callback appelée quand on clique sur "Rechercher" dans la SearchBar
    async function callbackSearchBar(e, params) {
        //Empêche le reload
        e.preventDefault();

        try {
            //Constitue l'url du fetch pour y ajouter les filtres
            let url = "/api/offers";
            if (params.keyWord != "") url += "?keyWord=" + params.keyWord;
            if (params.keyWord != "" && params.location != "")
                url += "&location=" + params.location;
            else if (params.location != "")
                url += "?location=" + params.location;

            setChargement(true);
            //Appelle l'API avec le fetch pour récupérer les offres
            const rep = await fetch(url);
            //Récupère l'objet json contenu dans la réponse
            const data = await rep.json();
            //Set l'objet data dans le sate offers
            setOffers(data);
            setChargement(false);
        } catch (err) {
            setChargement(false);
            console.log(err);
        }
    }

    useEffect(() => {
        async function loadOffers() {
            try
            {
                setChargement(true);
                const rep = await fetch("/api/offers");
                let data = await rep.json();
                setNOffers(data.length)
                if (data != null) data = data.slice(-4);
                setOffers(data);
                setChargement(false);
            }
            catch (err)
            {
                setChargement(false);
                console.log(err);
            }
        }

        loadOffers();

    }, []);

    return (
        <div className="flex flex-col items-center ">
            <Head title="Ponos" />
            <Header />
            <main className="bg-fond w-full">
                <div
                    className=" mb-[15vh] w-full pt-[10vh] pb-[10vh]"
                    style={{
                        backgroundImage: `url(img/bandeauViolet.jpg)`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <h1 className="font-heading leading-2 text-center text-5xl md:text-7xl text-gris">
                        Trouvez votre job parmi <br /> {Noffers} offres
                    </h1>
                    <SearchBar callback={callbackSearchBar} />
                </div>

                <div>
                    <h2 className="font-heading w-3/4 md:w-full text-4xl md:text-5xl mx-auto text-gris text-center">
                        Retrouvez les sur Ponos
                    </h2>
                    <Carousel />
                </div>

                <div>
                    <h2 className="font-heading w-3/4 md:w-full mx-auto text-4xl md:text-5xl text-gris text-center mb-[5vh]">
                        Nos offres les plus récentes
                    </h2>
                    <div className="flex flex-col justify-center items-center max-w-full md:max-w-2xl lg:max-w-5xl mx-auto mb-[5vh] px-4">
                        {chargement ? (
                            <LoadingScreen />
                        ) : (
                            offers.map((offer) => (
                                <OfferCardHome
                                    key={offer.id} offer={offer}
                                />
                            ))
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

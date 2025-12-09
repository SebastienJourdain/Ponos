import { useEffect, useState } from "react";
import { ModalePostule } from "../Composants/ModalePostule.jsx";
import { Header } from "../Composants/Header";
import { Footer } from "../Composants/Footer";
import { ArrowLeft } from "lucide-react";
import { Head } from "@inertiajs/react";

export default function OfferPage({ id }) {
    const [offer, setOffer] = useState({name: ""});
    const [connected, setConnected] = useState(false);
    useEffect(() => {
        async function getOffer() {
            try {
                const response = await fetch("/api/offer/" + id);
                const data = await response.json();
                setOffer(data[0]);
            } catch (error) {
                console.log(error);
            }
        }
        async function isAuth()
        {
            try
            {
                const rep = await fetch("/api/isAuth");
                if (rep.ok) setConnected(true);
            }
            catch (err)
            {
                console.log(err);
            }
        }
        getOffer();
        isAuth();
    }, []);
    return (
        <div className="flex flex-col items-center">
            <Head title={"Ponos - " + offer.name} />
            <Header />

            <main className="w-full">
                <section aria-label="Bandeau offre">
                    {/* 1) wrapper violet */}
                    <div
                        className="relative mb-[5vh] w-full pt-[10vh] pb-[10vh]"
                        style={{
                            backgroundImage: "url(/img/bandeauViolet.jpg)",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    >
                        <div className="mx-auto w-[92%] max-w-[1100px] py-6 px-4 ">
                            {/* 3) bouton retour */}
                            <button
                                type="button"
                                className="mb-4  md:absolute md:top-6 md:left-8 flex items-center gap-2 text-slate-800 text-sm font-heading hover:underline transition duration-200"
                                onClick={() => window.location ="/offers"}
                            >
                                <ArrowLeft size={15} />
                                Retourner aux offres d’emploi
                            </button>

                            {/* Création de la grille : logo, texte et boutons */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[96px_1fr_auto] sm:items-center sm:gap-6
">
                                <div className="bg-white rounded-xl ring-1 ring-slate-200 w-[96px] h-[96px] flex items-center justify-center mx-auto mt-5 md:mt-0">
                                    <img
                                        src={offer.logo}
                                        alt="Logo Umbrella Corporation"
                                        className="w-16 h-16 object-contain rounded-mdr"
                                    ></img>
                                </div>

                                <div className="min-w-0">
                                    <span className="inline-block text-md  text-orange py-1 rounded-full font-bold">
                                        {offer.duration}
                                    </span>
                                    <h2 className="font-bold">{offer.name}</h2>
                                    <p className="text-slate-600">
                                        posté le{" "}
                                        {new Date(
                                            offer.date
                                        ).toLocaleDateString("fr-FR", {
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "numeric",
                                        })}
                                    </p>
                                    <p className="inline-flex">
                                        {" "}
                                        <img
                                            className="w-5 h-5 mr-2"
                                            src="/img/localisation.svg"
                                            alt="icone localisation"
                                        ></img>{" "}
                                        {offer.address}
                                    </p>
                                </div>

                                <div className="flex flex-col items-stretch gap-3">
                                    { connected ? <ModalePostule offerId={offer.id} /> :
                                    (
                                        <button
                                            onClick={ () => window.location = "/login" }
                                            className="px-8 py-3 w-full rounded-full font-heading text-fond bg-orange shadow-md hover:scale-105 transition">
                                            Se connecter
                                        </button>
                                    ) }
                                    <button className=" px-8 py-3 rounded-full font-heading text-fond bg-gris shadow-md hover:scale-105 transition"
                                        onClick={() => window.location ="/company/" + offer.company_id}>
                                        Voir l'entreprise
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section aria-label="Zone de texte" className="content w-full md:w-4/6 mx-auto">
                    <div>
                        <p className="font-bold text-m px-8 py-3 pb-0">
                            {offer.name}
                        </p>
                        <p className="font-bold text-m px-8 py-3 pt-0">
                            {offer.address}
                        </p>
                        <p className="font-bold text-m px-8 py-3 pb-0">
                            {offer.name} – {offer.sector}
                        </p>

                        <p className="px-8 py-3">{offer.description}</p>
                    </div>

                    <div>
                        <p className="font-bold text-m px-8 py-3 pb-0">
                            Vos principales missions :
                        </p>
                        <p className="px-8 py-3">{offer.mission}</p>
                    </div>

                    <div>
                        <p className="font-bold text-m px-8 py-3 pb-0">
                            Profil recherché :
                        </p>
                        <p className="px-8 py-3">{offer.profil}</p>
                    </div>

                    <div>
                        <p className="font-bold text-m px-8 py-3 pb-0">
                            Expériences requises :
                        </p>
                        <p className="px-8 py-3">{offer.experience}</p>
                    </div>

                    <div>
                        <p className="font-bold text-m px-8 py-3 pb-0">
                            Rénumération :
                        </p>
                        <p className="px-8 py-3">
                            {offer.salary} € annuel brut
                        </p>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

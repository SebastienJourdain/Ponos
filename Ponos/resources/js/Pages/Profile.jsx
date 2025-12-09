import { useState, useEffect } from "react";
import { Header } from "../Composants/Header";
import { Footer } from "../Composants/Footer";
import { LoadingScreen } from "../Composants/LoadingScreen";
import { InfosProfil } from "../Composants/InfosProfil";
import { Suivi } from "../Composants/Suivi";
import { Head } from "@inertiajs/react";

export default function Profile({ appName }) {
    const [user, setUser] = useState({});
    const [chargement, setChargement] = useState(true);
    const [activeTab, setActiveTab] = useState("profil"); // <- nouvel état pour mobile

    useEffect(() => {
        async function loadUser() {
            try {
                setChargement(true);
                const rep = await fetch("/api/user");
                const data = await rep.json();
                setUser(data);
                setChargement(false);
            } catch (err) {
                setChargement(false);
                console.log(err);
            }
        }
        loadUser();
    }, []);

    return (
        <div className="flex flex-col items-center">
            <Head title="Ponos - Profil" />
            <Header />
            {chargement ? (
                <LoadingScreen />
            ) : (
                <main className="bg-fond w-full md:grid md:grid-cols-3 min-h-screen md:mr-8">

                    <h1 className="md:hidden block font-body text-noir text-center text-5xl my-[5vh]">
                        Bonjour,{" "}
                        <strong className="font-heading text-noir text-6xl">
                            {user.lastName} {user.firstName}
                        </strong>
                    </h1>

                    <div className="flex justify-center mb-6 md:hidden">
                        <button
                            className={`px-4 py-2 rounded-l-lg border border-noir font-body ${
                                activeTab === "profil"
                                    ? "bg-orange text-noir"
                                    : "bg-fond text-noir" 
                            }`}
                            onClick={() => setActiveTab("profil")}
                        >
                            Profil
                        </button>
                        <button
                            className={`px-4 py-2 rounded-r-lg border border-noir border-l-none font-body ${
                                activeTab === "suivi"
                                    ? "bg-orange text-noir"
                                    : "bg-fond text-noir"
                            }`}
                            onClick={() => setActiveTab("suivi")}
                        >
                            Suivi
                        </button>
                    </div>

                    <div className="block md:hidden w-full">
                        {activeTab === "profil" ? <InfosProfil user={user} /> : <Suivi user={user} />}
                    </div>

                    <div className="hidden md:block">
                        <InfosProfil user={user} />
                    </div>
                    <div className="hidden md:block md:col-span-2">
                        <Suivi user={user} />
                    </div>
                </main>
            )}
            <Footer />
        </div>
    );
}

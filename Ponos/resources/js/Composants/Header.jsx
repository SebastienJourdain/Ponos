"use client";
import { LogOut } from 'lucide-react';
import { useState, useEffect } from "react";

export function Header() {
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        async function isAuth()
        {
            try
            {
                const rep = await fetch("/api/isAuth");
                if (rep.ok) setConnected(true);
            }
            catch (err)
            {
            }
        }
        isAuth();
    }, []);

    async function disconnect()
    {
        try
        {
            const rep = await fetch("/api/disconnect", {
                method: "POST"
            });
            if (rep.ok) window.location = "/";
        }
        catch (err)
        {
            console.log(err);
        }
    }

    return (
        <nav className="bg-fond flex flex-col md:flex-row justify-between items-center top-20 mb-10 md:mb-20 mt-10 md:mt-20 w-full px-[7vw] gap-6 md:gap-0">
            <div>
                <h1
                    className="font-heading text-noir text-4xl sm:text-5xl md:text-5xl cursor-pointer text-center md:text-left"
                    onClick={() => (window.location = "/")}
                >
                    Ponos
                </h1>
            </div>
            <div className="flex flex-wrap justify-center md:justify-between font-body text-gris items-center gap-4 sm:gap-6 md:gap-10 w-full md:w-auto">
                <a
                    className="hover:text-orange hover:font-bold transition"
                    href="/offers"
                >
                    Emplois
                </a>
                <a
                    className="hover:text-orange hover:font-bold transition"
                    href="/companies"
                >
                    Entreprises
                </a>
                <button
                    className="hover:scale-105 font-heading inline-flex items-center p-3 gap-2 md:gap-4 px-5 md:px-6 rounded-lg text-fond bg-noir transition text-sm md:text-base"
                    onClick={() => (window.location = "/login")}
                >
                    { connected ? "Mon compte" : "Connexion" }
                    <img
                        src="/img/userHeader.svg"
                        alt="user icon"
                        className="w-5 h-5"
                    />
                </button>
                { connected ? 
                (
                    <button className="bg-rouge inline-flex p-3 text-white rounded-md hover:scale-105 transition "
                    onClick={ () => disconnect() }>
                        <LogOut />
                    </button>
                ) : "" }
            </div>
        </nav>
    );
}

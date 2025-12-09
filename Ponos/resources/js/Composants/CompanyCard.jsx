import { useEffect, useState } from "react";

export function CompanyCard({ company }) {
    return (
        <div className="hover:shadow-2xl transition rounded-md bg-white flex flex-col md:flex-row w-full lg:w-[calc(50%-20px)]">
            <div className="rounded-md w-full md:w-1/4 bg-gris py-8 md:py-0 flex">
                <div className="w-3/4 md:w-1/2 h-full md:h-1/2 m-auto flex bg-white rounded-md">
                    <img
                        src={company.logo}
                        alt="Logo entreprise"
                        className="w-3/4 m-auto"
                    ></img>
                </div>
            </div>
            <div className="flex flex-col p-5 w-full md:w-3/4 items-center md:items-end">
                <h4 className="w-full">{company.name}</h4>
                <p className="w-full">{company.sector}</p>
                <p className="w-full">{company.address}</p>
                <p className="w-full">
                    {company.offers_count} offre
                    {company.offers_count > 1 ? "s" : ""} publiée
                    {company.offers_count > 1 ? "s" : ""}
                </p>
                <button
                    className="font-heading transition hover:scale-105 bg-gris mt-5 md:mt-0 rounded-xl p-2 text-fond"
                    onClick={() => (window.location = "/company/" + company.id)}
                >
                    Voir l'entreprise
                </button>
            </div>
        </div>
    );
}

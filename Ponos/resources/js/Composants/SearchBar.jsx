import { useState } from "react";

/* Callback :
    Fonction qui est appelée au clic sur le bouton "Rechercher"
    Paramètres requis pour le bon fonctionnement :
        -1er : e (paramètre d'événement renvoyé automatiquement par le onClick, permet de preventDefault pour
        éviter le reload de la page)
        -2e : Objet au format json contenant le mot-clef et la localisation entrés par l'utilisateur
*/

export function SearchBar({ callback })
{
    const [keyWord, setKeyWord] = useState("");
    const [location, setLocation] = useState("");

    return (
        <form className="flex flex-col items-center md:items-stretch md:flex-row justify-center mt-20">
            <div className="h-auto w-3/4 p-3 md:p-0 md:w-2/6 rounded-full md:rounded-none md:rounded-l-2xl border border-solid border-noir flex flex-row bg-white">
                <img className="ml-2 mr-2 h-[24px] flex m-auto" src="/img/loupe.svg" alt="Loupe"></img>
                <input title="keyword" className="h-full w-full rounded-full lg:rounded-none" type="text" placeholder="Mot-clef (secteur, nom, ...)" 
                onChange={ (e) => setKeyWord(e.target.value) }></input>
            </div>
            <div className="h-auto mt-5 md:mt-0 p-3 md:p-0 w-3/4 md:w-2/6 border rounded-full md:rounded-none border-solid border-noir flex flex-row bg-white">
                <img className="ml-2 mr-2 h-[24px] flex m-auto" src="/img/localisation.svg" alt="Loupe"></img>
                <input title="location" className="h-full w-full rounded-full lg:rounded-none" type="text" placeholder="Lieu (ville, code postal, ...)"
                onChange={ (e) => setLocation(e.target.value) }></input>
            </div>
            <button className="bg-orange mt-5 md:mt-0 w-3/4 md:w-1/6 text-fond font-heading rounded-2xl md:rounded-none md:rounded-r-2xl p-3" type="submit"
            onClick={(e) => callback(e, { keyWord: keyWord, location: location }) }>Rechercher</button>
        </form>
    );
}
import { useState } from "react";
import { ToastDanger } from "./ToastDanger";

export function RegisterForm({ setBRegister })
{
    const domainsOptions = [
        "Aucun",
        "Commerce de détail",
        "Loisirs créatifs",
        "Décoration d'intérieur",
        "Industrie",
        "Construction",
        "Ingénierie mécanique",
        "Recherche pharmaceutique",
        "Biotechnologie",
        "Sécurité industrielle",
        "Intelligence artificelle",
        "Cybersécurité",
        "Robotique autonome",
        "Enseignement supérieur",
        "Innovation",
        "Technologies de l'information",
        "Distribution",
        "Bricolage",
        "Aménagement de la maison",
        "Logistique"
    ]
    const [formDomains, setFormDomains] = useState(["Aucun", "Aucun", "Aucun"]);
    const [formValues, setFormValues] = useState({ 
        lastName: "",
        firstName: "",
        mail: "",
        address: "",
        phone: "",
        domain1: "Aucun",
        domain2: "Aucun",
        domain3: "Aucun",
        password: "" });
    const [errMessage, setErrMessage] = useState("");

    const mailRegExp = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    const nameRegExp = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/;

    async function registerUser(e)
    {
        e.preventDefault();
        document.body.style.cursor = "wait";

        //Nom de famille
        if (formValues.lastName == "" || !nameRegExp.test(formValues.lastName)) setErrMessage(<ToastDanger message={"Nom invalide"} clickCallBack={(e) => { setErrMessage("") }}/>);

        //Prénom
        else if (formValues.firstName == "" || !nameRegExp.test(formValues.firstName)) setErrMessage(<ToastDanger message={"Prénom invalide"} clickCallBack={(e) => { setErrMessage("") }}/>);

        //Mail non valide
        else if (formValues.mail == "" || !mailRegExp.test(formValues.mail)) setErrMessage(<ToastDanger message={"Mail invalide"} clickCallBack={(e) => { setErrMessage("") }}/>);

        //MDP non valide
        else if (formValues.password == "") setErrMessage(<ToastDanger message={"Mot de passe invalide"} clickCallBack={(e) => { setErrMessage("") }}/>);

        else
        {
            try
            {
                let domains = (formDomains[0] + "," + formDomains[1] + "," + formDomains[2]).replace("Aucun", "").replace(",,", ",");
                if (domains[domains.length - 1] == ",") domains = domains.slice(0, -1);
                const body = JSON.stringify({
                    mail: formValues.mail,
                    password: formValues.password,
                    lastName: formValues.lastName,
                    firstName: formValues.firstName,
                    address: formValues.address,
                    phone: formValues.phone,
                    domain: domains
                })
                const rep = await fetch("/api/register", {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: body
                });
                const data = await rep.json();
                if (rep.ok)
                {
                    window.location = "/dashboard";
                }
                else
                {
                    setErrMessage(<ToastDanger message={data.message} clickCallBack={(e) => { setErrMessage("") }}/>);
                }
            }
            catch (err)
            {
                console.log(err);
            }
        }

        document.body.style.cursor = "default";
    }

    return (
    <div className="my-8">
        {errMessage}
        <div id='titre' className="border-b-2 border-noir w-2/3 m-auto text-center mb-5 pb-3">
            <h1 className="text-4xl md:text-6xl">Boostez vos chances de trouver un job, <br />rejoignez <span className="font-heading text-gris">Ponos</span></h1>
        </div>
        <p className="text-center text-md md:text-2xl">Déjà inscrit ? <span className="text-gris cursor-pointer hover:font-bold hover:text-orange" onClick={ () => setBRegister(false) }>Connectez vous</span></p>
        <form className="flex flex-wrap m-auto mt-10 md:w-7xl gap-10 text-xl w-3/4" onSubmit={(e) => registerUser(e) }>
        <div className="w-[calc(50%-theme(spacing.10)/2)] flex flex-col gap-2">
            <label htmlFor="lastName">Nom*</label>
            <input id="lastName" name="lastName" type="text" className="border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => setFormValues((prev) => ({ ...prev, lastName: e.target.value}))}></input>
        </div>
        <div className="w-[calc(50%-theme(spacing.10)/2)] flex flex-col gap-2">
            <label htmlFor="firstName">Prénom*</label>
            <input id="firstName" name="firstName" type="text" className="border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => setFormValues((prev) => ({ ...prev, firstName: e.target.value}))}></input>
        </div>
        <div className="w-[calc(50%-theme(spacing.10)/2)] flex flex-col gap-2">
            <label htmlFor="address">Adresse</label>
            <input id="address" name="address" type="text" className="border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => setFormValues((prev) => ({ ...prev, address: e.target.value}))}></input>
        </div>
        <div className="w-[calc(50%-theme(spacing.10)/2)] flex flex-col gap-2">
            <label htmlFor="phone">Téléphone</label>
            <input id="phone" name="phone" type="phone" className="border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => setFormValues((prev) => ({ ...prev, phone: e.target.value}))}></input>
        </div>
        <div className="w-full flex flex-col gap-2">
            <label htmlFor="domain">Domaines de recherche</label>
            <div id="domain" className="flex flex-row flex-wrap gap-10">
            <select className="flex-1 max-w-full border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => {
                const updated = [...formDomains];
                updated[0] = e.target.value;
                setFormDomains(updated)
            }}>
                {domainsOptions.map((opt) => (<option key={opt} value={opt}>{opt}</option>))}
            </select>
            <select className="flex-1 max-w-full border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => {
                const updated = [...formDomains];
                updated[1] = e.target.value;
                setFormDomains(updated)
            }}>
                {domainsOptions.map((opt) => (<option key={opt} value={opt}>{opt}</option>))}
            </select>
            <select className="flex-1 max-w-full border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => {
                const updated = [...formDomains];
                updated[2] = e.target.value;
                setFormDomains(updated)
            }}>
                {domainsOptions.map((opt) => (<option key={opt} value={opt}>{opt}</option>))}
            </select>
            </div>
        </div>
        <div className="w-full md:w-[calc(50%-theme(spacing.10)/2)] flex flex-col gap-2">
            <label htmlFor="mail">Email*</label>
            <input id="mail" name="mail" type="text" className="border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => setFormValues((prev) => ({ ...prev, mail: e.target.value}))}></input>
        </div>
        <div className="w-full md:w-[calc(50%-theme(spacing.10)/2)] flex flex-col gap-2">
            <label htmlFor="password">Mot de passe*</label>
            <input id="password" name="password" type="password" className="border border-noir rounded-lg bg-transparent h-10 p-2"
            onChange={(e) => setFormValues((prev) => ({ ...prev, password: e.target.value}))}></input>
        </div>
        <div className="w-full">
            <button className="transition hover:scale-105 flex bg-orange text-fond font-heading py-2 px-10 rounded-xl m-auto mt-10" >Inscription</button>
        </div>
        </form>
    </div>
    );
}

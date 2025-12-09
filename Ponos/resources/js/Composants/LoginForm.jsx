import { useState } from "react";
import { ToastDanger } from "./ToastDanger";

export function LoginForm({ setBRegister })
{
    const [formValues, setFormValues] = useState({ mail: "", password: "" });
    const [errMessage, setErrMessage] = useState("");
    const mailRegExp = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    async function logUser(e)
    {
        e.preventDefault();
        document.body.style.cursor = "wait";
        if (formValues.mail == ""|| !mailRegExp.test(formValues.mail))
        {
            setErrMessage(<ToastDanger message={"Format du mail invalide"} clickCallBack={(e) => { setErrMessage("") }}/>);
        }
        else if (formValues.password == "")
        {
            setErrMessage(<ToastDanger message={"Mot de passe vide"} clickCallBack={(e) => { setErrMessage("") }}/>);
        }
        else
        {
            try
            {
                const rep = await fetch("/api/login", {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({ mail: formValues.mail, password: formValues.password })
                });
                const data = await rep.json();
                if (rep.ok)
                {
                    document.body.style.cursor = "default";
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
            <h1 className="text-4xl md:text-6xl">Connectez vous à votre <br />compte <span className="font-heading text-gris">Ponos</span></h1>
        </div>
        <p className="text-center text-md md:text-2xl">Pas encore de compte ? <span className="text-gris cursor-pointer hover:font-bold hover:text-orange" onClick={ () => setBRegister(true) }>Inscrivez vous</span></p>
        <form className="flex flex-col items-center m-auto mt-10 w-full max-w-7xl gap-10 text-xl" onSubmit={ (e) => logUser(e) }>
            <div className="w-3/4 md:w-1/2 flex flex-col gap-2 text-xl">
                <label htmlFor="mail">Email*</label>
                <input id="mail" name="mail" type="text" className="border border-noir rounded-lg bg-transparent h-10 p-2"
                onChange={(e) => { setFormValues((prev) => ({ ...prev, mail: e.target.value }))}}></input>
            </div>
            <div className="w-3/4 md:w-1/2 flex flex-col gap-2 text-xl">
                <label htmlFor="password">Mot de passe*</label>
                <input id="password" name="password" type="password" className="border border-noir rounded-lg bg-transparent h-10 p-2"
                onChange={(e) => { setFormValues((prev) => ({ ...prev, password: e.target.value }))}}></input>
            </div>
            <div className="w-full">
                <button className="transition hover:scale-105 flex bg-orange text-fond font-heading py-2 px-10 rounded-xl m-auto mt-10">Connexion</button>
            </div>
        </form>
    </div>
    );
}
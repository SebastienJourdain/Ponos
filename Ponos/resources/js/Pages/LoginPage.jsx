import { Head } from "@inertiajs/react";
import { Header } from "../Composants/Header.jsx";
import { Footer } from "../Composants/Footer.jsx";
import { useState } from "react";
import { RegisterForm } from "../Composants/RegisterForm.jsx";
import { LoginForm } from "../Composants/LoginForm.jsx";

export default function LoginPage() {
  const [bRegister, setBRegister] = useState(false);

  return (
    <div className="flex min-h-screen flex-col items-center">
      <Head title="Ponos - Connexion" />
      <Header />
      <main className=" w-full bg-fond font-body px-0 md:px-20">
        <div className="rounded-2xl w-1/4 m-auto mt-10"></div>
        { bRegister ? <RegisterForm setBRegister={setBRegister} /> : <LoginForm setBRegister={setBRegister} /> }
      </main>
      <Footer />
    </div>
  )
}

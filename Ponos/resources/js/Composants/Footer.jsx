"use client";

export function Footer() {
    return (
        <footer className="bg-noir w-full flex flex-col items-center">
            <h3 className="font-heading mt-10 text-center text-5xl mb-3 text-fond">
                Ponos
            </h3>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 border-t pt-10 w-full max-w-xs sm:max-w-md">
                <img
                    src="/img/facebook.svg"
                    alt="Facebook"
                    className="w-6 h-6 sm:w-8 sm:h-8"
                />
                <img
                    src="/img/twitter.svg"
                    alt="Twitter"
                    className="w-6 h-6 sm:w-8 sm:h-8"
                />
                <img
                    src="/img/linkedin.svg"
                    alt="LinkedIn"
                    className="w-6 h-6 sm:w-8 sm:h-8"
                />
                <img
                    src="/img/instagram.svg"
                    alt="Instagram"
                    className="w-6 h-6 sm:w-8 sm:h-8"
                />
            </div>

            <div className="flex mb-10 mt-10 flex-col items-center md:flex-row justify-between gap-10 text-fond font-body">
                <p>Mentions légales</p>
                <p>CGU</p>
                <p>Politique de confidentialité</p>
                <p>Politique cookies</p>
                <p>Gestion des cookies</p>
            </div>
        </footer>
    );
}

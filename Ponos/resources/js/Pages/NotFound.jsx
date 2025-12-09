import { Head } from "@inertiajs/react";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center h-screen text-center bg-fond">
      <Head title="Ponos - 404" />
      <h1 className="text-6xl font-heading text-noir">404</h1>
      <p className="text-xl mt-4 text-noir">La page que vous recherchez n'existe pas...</p>
      <button
        href="/"
        className="mt-6 px-6 py-2 bg-orange text-xl text-fond font-heading rounded-lg hover:scale-105 transition"
        onClick={() => window.location = "/"}
      >
        Retourner sur le site
      </button>
    </main>
  );
}

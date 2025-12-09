import React, { useState, useEffect } from "react";

export function ModaleDelete({ user }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const openModal = () => {
        setIsOpen(true);
        setTimeout(() => setIsAnimating(true), 10);
    };

    const closeModal = () => {
        setIsAnimating(false);
        setTimeout(() => setIsOpen(false), 300);
    };

    async function deleteUser()
    {
        try
        {
            const rep = await fetch("/api/user/" + user.id, {
                credentials: "include",
                method: "DELETE"
            });
            if (rep.ok) window.location = "/";
        }
        catch (err)
        {
            console.log(err);
        }
    }

    return (
        <div className="flex items-center justify-center p-4">
            <button
                onClick={openModal}
                className="bg-rouge inline-flex gap-4 font-heading text-fond px-8 py-1 w-full lg:w-80 break-words mt-8 rounded-md hover:scale-105 transition "
            >
                Supprimer mon compte <img src="img/trash.svg" alt="" />
            </button>

            {isOpen && (
                <div
                    className={`fixed inset-0 bg-black flex items-center justify-center p-4 z-50 transition-opacity duration-300 ${
                        isAnimating ? "bg-opacity-50" : "bg-opacity-0"
                    }`}
                    onClick={closeModal}
                >
                    <div
                        className={`bg-noir rounded-lg shadow-xl max-w-lg w-full p-6 transition-all duration-300 ${
                            isAnimating
                                ? "scale-100 opacity-100"
                                : "scale-95 opacity-0"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-center">
                                <strong className="text-rouge font-heading">
                                    /!\
                                </strong>{" "}
                                ATTENTION CETTE ACTION EST IRREVERSIBLE{" "}
                                <strong className="text-rouge font-heading">
                                    /!\
                                </strong>
                            </h2>
                            <button
                                onClick={closeModal}
                                className="text-fond hover:text-rouge text-2xl font-bold leading-none flex items-center justify-center w-8 h-8"
                            >
                                x
                            </button>
                        </div>
                        <div className="flex justify-center">
                            <button
                                type="submit"
                                className="bg-rouge px-8 hover:scale-105 text-fond font-heading py-2 rounded-lg transition"
                                onClick={ () => deleteUser() }
                            >
                                Confirmer la suppression
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

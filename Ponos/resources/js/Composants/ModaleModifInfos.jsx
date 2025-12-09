import React, { useState, useEffect } from "react";

export function ModaleModifInfos({ user }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [formData, setFormData] = useState({
        mail: user.mail,
        password: "",
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        address: user.address,
        domain: user.domain
    });

    const openModal = () => {
        setIsOpen(true);
        setTimeout(() => setIsAnimating(true), 10);
    };

    const closeModal = () => {
        setIsAnimating(false);
        setTimeout(() => setIsOpen(false), 300);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try
        {
            const rep = await fetch(`/api/user/${user.id}`, {
                method: "PUT",
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(formData)
            });
            window.location = "/dashboard";
        }
        catch (err)
        {
            console.log(err);
        }
        closeModal();
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="flex items-center justify-center p-4">
            <button
                onClick={openModal}
                className="bg-orange font-heading text-fond px-5 py-1 w-full lg:w-80 break-words rounded-md mt-8 hover:scale-105 transition "
            >
                Modifier mes informations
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
                            <h2 className="text-2xl font-heading text-fond">
                                Modification des données
                            </h2>
                            <button
                                onClick={closeModal}
                                className="text-fond hover:text-orange text-2xl font-bold leading-none flex items-center justify-center w-8 h-8"
                            >
                                x
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="flex flex-row gap-4 ">
                                <div>
                                    <label className="block text-fond font-body mb-2">
                                        Nom
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={(e) => handleChange(e)}
                                        className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                    />
                                </div>
                                <div>
                                    <label className="block text-fond font-body mb-2">
                                        Prénom
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={(e) => handleChange(e)}
                                        className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-fond font-body mb-2">
                                    Adresse
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={(e) => handleChange(e)}
                                    className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                />
                            </div>

                            <label className="block text-fond font-body mb-2">
                                Téléphone
                            </label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={(e) => handleChange(e)}
                                className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                            />

                            <label className="block text-fond font-body mb-2">
                                Domaines de recherche
                            </label>
                            <input
                                type="text"
                                name="domain"
                                value={formData.domain}
                                onChange={(e) => handleChange(e)}
                                className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                            />

                            <label className="block text-fond font-body mb-2">
                                Adresse mail
                            </label>
                            <input
                                type="text"
                                name="mail"
                                value={formData.mail}
                                onChange={(e) => handleChange(e) }
                                className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                            />

                            <label className="block text-fond font-body mb-2">
                                Nouveau mot de passe
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={(e) => handleChange(e) }
                                className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                placeholder="Entrez votre nouveau mot de passe"
                            />

                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={(e) => handleSubmit(e) }
                                    className="flex-1 bg-orange hover:scale-105 text-fond font-heading py-2 rounded-lg transition"
                                >
                                    Confirmer
                                </button>
                                <button
                                    onClick={closeModal}
                                    className="flex-1 bg-gris hover:scale-105 text-fond font-heading py-2 rounded-lg transition"
                                >
                                    Annuler
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

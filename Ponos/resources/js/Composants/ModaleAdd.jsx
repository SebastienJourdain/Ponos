import { useState, useEffect } from "react";
import { Plus } from 'lucide-react';

export function ModaleAdd({ }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        sector: "",
        salary: 0,
        type: "",
        duration: "",
        experience: "",
        profil: "",
        description: "",
        mission: ""
    });

    const openModal = () => {
        setIsOpen(true);
        setTimeout(() => setIsAnimating(true), 10);
    };

    const closeModal = () => {
        setIsAnimating(false);
        setTimeout(() => setIsOpen(false), 300);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleTextareaInput = (e) => {
        e.target.style.height = "auto";
        e.target.style.height = `${e.target.scrollHeight}px`;
        handleChange(e);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try
        {
            const resp = await fetch("/api/offer", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            closeModal();
            setTimeout(() =>
            setFormData({
                name: "",
                sector: "",
                salary: 0,
                type: "",
                duration: "",
                experience: "",
                profil: "",
                description: "",
                mission: ""
            }), 300 );
        }
        catch (err)
        {
            console.log(err);
        }
    };

    return (
        <div className="flex items-center justify-center p-4">
            <button
                onClick={openModal}
                className="bg-vert inline-flex gap-4 justify-center font-heading text-fond px-5 py-1 w-80 rounded-md mt-8 hover:scale-105 transition"
            >
                Ajouter une offre <Plus />
            </button>

            {isOpen && (
                <div
                    className={`fixed inset-0 bg-black flex items-center justify-center p-4 z-50 transition-opacity duration-300 ${
                        isAnimating ? "bg-opacity-50" : "bg-opacity-0"
                    }`}
                    onClick={closeModal}
                >
                    <div
                        className={`bg-noir rounded-lg shadow-xl max-w-3xl w-full p-6 transition-all duration-300 ${
                            isAnimating
                                ? "scale-100 opacity-100"
                                : "scale-95 opacity-0"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-heading text-fond">
                                Ajouter une offre d'emploi
                            </h2>
                            <button
                                onClick={closeModal}
                                className="text-fond hover:text-orange text-2xl font-bold leading-none flex items-center justify-center w-8 h-8"
                            >
                                x
                            </button>
                        </div>

                        <p className="text-fond font-body mb-3">
                            Veillez à bien remplir tous les champs du formulaire
                        </p>

                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex flex-row gap-4">
                                <div className="flex-1">
                                    <label className="block text-fond font-body mb-2">
                                        Libellé du poste
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={(e) => handleChange(e)}
                                        placeholder="Poste"
                                        className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-fond font-body mb-2">
                                        Secteur
                                    </label>
                                    <input
                                        type="text"
                                        name="sector"
                                        value={formData.sector}
                                        onChange={(e) => handleChange(e)}
                                        placeholder="Secteur"
                                        className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-row gap-4">
                                
                                <div className="flex-1">
                                    <label className="block text-fond font-body mb-2">
                                        Type de contrat
                                    </label>
                                    <input
                                        type="text"
                                        name="type"
                                        value={formData.type}
                                        onChange={(e) => handleChange(e)}
                                        placeholder="Type de contrat"
                                        className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                    />
                                </div>
                        
                                <div className="flex-1">
                                    <label className="block text-fond font-body mb-2">
                                        Durée de poste
                                    </label>
                                    <input
                                        type="text"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={(e) => handleChange(e)}
                                        placeholder="Durée"
                                        className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-fond font-body mb-2">
                                        Salaire annuel
                                    </label>
                                    <input
                                        type="number"
                                        name="salary"
                                        value={formData.salary}
                                        onChange={(e) => handleChange(e)}
                                        placeholder="Salaire annuel"
                                        className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-row gap-4">

                            <div className="flex-1">
                                <label className="block text-fond font-medium mb-2">
                                    Description du poste
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={(e) => handleTextareaInput(e)}
                                    className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange overflow-hidden resize-none"
                                    placeholder="Description du poste"
                                    rows="4"
                                ></textarea>
                            </div>

                            <div className="flex-1">
                                <label className="block text-fond font-medium mb-2">
                                    Missions
                                </label>
                                <textarea
                                    name="mission"
                                    value={formData.mission}
                                    onChange={(e) => handleTextareaInput(e)}
                                    className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange overflow-hidden resize-none"
                                    placeholder="Détaillez les missions"
                                    rows="4"
                                ></textarea>
                            </div>

                            </div>
                            <div className="flex flex-row gap-4">

                            <div className="flex-1">
                                <label className="block text-fond font-medium mb-2">
                                    Profil recherché
                                </label>
                                <textarea
                                    name="profil"
                                    value={formData.profil}
                                    onChange={(e) => handleTextareaInput(e)}
                                    className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange overflow-hidden resize-none"
                                    placeholder="Profil recherché"
                                    rows="4"
                                ></textarea>
                            </div>



                            <div className="flex-1">
                                <label className="block text-fond font-medium mb-2">
                                    Expérience requise
                                </label>
                                <textarea
                                    name="experience"
                                    value={formData.experience}
                                    onChange={(e) => handleTextareaInput(e)}
                                    className="w-full bg-fond text-noir px-4 py-2 border border-gris rounded-lg focus:outline-none focus:ring-2 focus:ring-orange overflow-hidden resize-none"
                                    placeholder="Expérience requise"
                                    rows="4"
                                ></textarea>
                            </div>

                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    className="flex-1 bg-orange hover:scale-105 text-fond font-heading py-2 rounded-lg transition"
                                >
                                    Ajouter
                                </button>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="flex-1 bg-gris hover:scale-105 text-fond font-heading py-2 rounded-lg transition"
                                >
                                    Annuler
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

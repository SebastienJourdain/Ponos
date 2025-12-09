import { useEffect, useState } from "react";
import { ArrowLeft, ArrowDownToLine, Users, Briefcase } from "lucide-react";

export function ApplicationsListProfile({ offer_id, setDisplayedApplications })
{
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        async function getApplications()
        {
            try
            {
                const rep = await fetch("/api/applicationsWithOffer/" + offer_id);
                const data = await rep.json();
                setApplications(data);
            }
            catch (err)
            {
                console.log(err);
            }
        }
        getApplications();
    }, []);

    async function putApplication(id, i)
    {
        try
        {
            const body = JSON.stringify({
                status: applications[i].status
            });
            const rep = await fetch(`/api/applicationStatus/${id}`, {
                method: "PUT",
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: body
            });
            const data = await rep.json();
        }
        catch (err)
        {
            console.log(err);
        }
    }

    return (
        <div className="md:col-span-2 md:mr-5 flex flex-col items-center md:py-[5vh] font-body">
            <button className="inline-flex items-center gap-5 text-xl font-body hover:underline" onClick={() => setDisplayedApplications(-1)}><ArrowLeft size={20} />Revenir aux offres</button>
            <div className="grid font-body md:grid-cols-2 gap-8 w-full px-5 lg:px-[2vw] py-[5vh]">
                {applications.map((application, i) => (
                    <div key={application.id} className="border bg-white text-xl border-noir p-2 rounded-2xl">
                        
                        <p className="text-center text-gris font-bold my-5">
                            {application.lastName} <strong className="text-noir">{application.firstName}</strong>
                        </p>
                        <a className="flex justify-center text-white mb-5" href={"/api/cv/" + application.cv.split("/").pop() } target="_blank"><button className="hover:scale-105 inline-flex width-3/4 break-words items-center gap-5 px-4 bg-orange rounded-md">Télécharger le CV <ArrowDownToLine size={20} /></button></a>
                        <p className="px-1/10 h-[15vh] overflow-y-scroll">
                            {application.message}
                        </p>
                        <label htmlFor="status" className="text-center text-violet font-bold mb-5">
                            Statut :
                        </label>
                        <select name="status" id="status" className="bg-transparent my-5" value={application.status}
                        onChange={(e) => {
                            const updated = [...applications];
                            updated[i].status = e.target.value;
                            setApplications(updated);
                            putApplication(application.id, i)
                        }}>
                            <option value="Envoyée">Envoyée</option>
                            <option value="Acceptée">Acceptée</option>
                            <option value="Refusée">Refusée</option>
                        </select>
                    </div>
                ))}
            </div>
        </div>
    );
}
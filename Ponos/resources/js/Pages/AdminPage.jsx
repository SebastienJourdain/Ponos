import { Header } from "../Composants/Header.jsx";
import { Footer } from "../Composants/Footer.jsx";
import { useEffect, useState } from "react";
import { Trash } from 'lucide-react';
import { Head } from "@inertiajs/react";

export default function AdminPage() {
  const [offers, setOffers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [users, setUsers] = useState([]);
  const [applications, setApplications] = useState([]);

  async function getOffers()
  {
    try
    {
      const rep = await fetch("/api/offers");
      const data = await rep.json();
      data.sort((a, b) => a.id - b.id);
      setOffers(data);
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function getCompanies()
  {
    try
    {
      const rep = await fetch("/api/companies");
      const data = await rep.json();
      data.sort((a, b) => a.id - b.id);
      setCompanies(data);
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function getApplications()
  {
    try
    {
      const rep = await fetch("/api/applications");
      const data = await rep.json();
      data.sort((a, b) => a.id - b.id);
      setApplications(data);
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function getUsers()
  {
    try
    {
      const rep = await fetch("/api/users");
      const data = await rep.json();
      data.sort((a, b) => a.id - b.id);
      setUsers(data);
    }
    catch (err)
    {
      console.log(err);
    }
  }

  async function putOffer(i, id)
  {
    try
    {
      const body = JSON.stringify({
        name: offers[i].name,
        sector: offers[i].sector,
        salary: offers[i].salary,
        type: offers[i].type,
        duration: offers[i].duration,
        experience: offers[i].experience,
        profil: offers[i].profil,
        description: offers[i].description,
        mission: offers[i].mission,
        date: offers[i].date,
        company_id: offers[i].company_id
      });
      const rep = await fetch(`/api/offer/${id}`, {
          method: "PUT",
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: body
      });
      const data = await rep.json();
      getOffers();
    }
    catch (err)
    {
      console.log(err);
    }
  }

  async function putCompany(i, id)
  {
    try
    {
      const body = JSON.stringify({
        name: companies[i].name,
        sector: companies[i].sector,
        address: companies[i].address,
        description: companies[i].description,
        logo: companies[i].logo,
        company_id: companies[i].company_id
      });
      const rep = await fetch(`/api/company/${id}`, {
          method: "PUT",
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: body
      });
      const data = await rep.json();
      getCompanies();
    }
    catch (err)
    {
      console.log(err);
    }
  }

  async function putApplication(i, id)
  {
    try
    {
      const body = JSON.stringify({
        mail: applications[i].mail,
        firstName: applications[i].firstName,
        lastName: applications[i].lastName,
        cv: applications[i].cv,
        message: applications[i].message
      });
      const rep = await fetch(`/api/application/${id}`, {
          method: "PUT",
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: body
      });
      const data = await rep.json();
      getApplications();
    }
    catch (err)
    {
      console.log(err);
    }
  }

  async function putUser(i, id)
  {
    try
    {
      const body = JSON.stringify({
        mail: users[i].mail,
        password: users[i].password,
        firstName: users[i].firstName,
        lastName: users[i].lastName,
        phone: users[i].phone,
        address: users[i].address,
        domain: users[i].domain,
        company_id: users[i].company_id
      });
      const rep = await fetch(`/api/user/${id}`, {
          method: "PUT",
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: body
      });
      const data = await rep.json();
      getUsers();
    }
    catch (err)
    {
      console.log(err);
    }
  }

  async function deleteOffer(id)
  {
    try
    {
      const rep = await fetch("/api/offer/" + id, {
        credentials: "include",
        method: "DELETE"
      });
      const data = await rep.json();
      getOffers();
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function deleteCompany(id)
  {
    try
    {
      const rep = await fetch("/api/company/" + id, {
        credentials: "include",
        method: "DELETE"
      });
      const data = await rep.json();
      getCompanies();
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function deleteApplication(id)
  {
    try
    {
      const rep = await fetch("/api/application/" + id, {
        credentials: "include",
        method: "DELETE"
      });
      const data = await rep.json();
      getApplications();
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function deleteUser(id)
  {
    try
    {
      const rep = await fetch("/api/user/" + id, {
        credentials: "include",
        method: "DELETE"
      });
      const data = await rep.json();
      getUsers();
    }
    catch (err)
    {
      console.log(err);
    }
  }

  async function addOffer()
  {
    try
    {
      const rep = await fetch("/api/emptyOffer/", {
        credentials: "include",
        method: "POST"
      });
      const data = await rep.json();
      getOffers();
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function addCompany()
  {
    try
    {
      const rep = await fetch("/api/emptyCompany/", {
        credentials: "include",
        method: "POST"
      });
      const data = await rep.json();
      getCompanies();
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function addApplication()
  {
    try
    {
      const rep = await fetch("/api/emptyApplication/", {
        credentials: "include",
        method: "POST"
      });
      const data = await rep.json();
      getApplications();
    }
    catch (err)
    {
      console.log(err);
    }
  }
  async function addUser()
  {
    try
    {
      const rep = await fetch("/api/emptyUser/", {
        credentials: "include",
        method: "POST"
      });
      const data = await rep.json();
      getUsers();
    }
    catch (err)
    {
      console.log(err);
    }
  }

  useEffect(() => {
    getOffers();
    getCompanies();
    getApplications();
    getUsers();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <Head title="Ponos - Admin" />
      <Header />
      <main className="min-h-screen w-full bg-fond font-body px-20 flex flex-col overflow-x-scroll">
        <table className="table-auto w-full border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden mt-20">
          <caption className="caption-top text-xl font-semibold mb-4 text-gray-800">
            Offres d'emploi
          </caption>
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">ID</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Nom</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Secteur</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Salaire</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Durée</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Expérience</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Profil</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Mission</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
              <th className="border border-gray-300 px-4 py-2 text-left">ID Entreprise</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Supprimer</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
              { offers.map((o, i) => (
                <tr key={o.id} className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-colors">
                  <td className="border border-gray-300 px-4 py-2">{o.id}</td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={o.name} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].name = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={o.sector} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].sector = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="number" value={o.salary == null ? 0 : o.salary} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].salary = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={o.type} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].type = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={o.duration == null ? "-" : o.duration} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].duration = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><textarea value={o.experience == null ? "" : o.experience} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].experience = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }></textarea></td>
                  <td className="border border-gray-300 px-4 py-2"><textarea value={o.profil == null ? "" : o.profil} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].profil = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }></textarea></td>
                  <td className="border border-gray-300 px-4 py-2"><textarea value={o.description  == null ? "" : o.description} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].description = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }></textarea></td>
                  <td className="border border-gray-300 px-4 py-2"><textarea value={o.mission  == null ? "" : o.mission} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].mission = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }></textarea></td>
                  <td className="border border-gray-300 px-4 py-2">{o.date}</td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={o.company_id} onChange={(e) => {
                    const updated = [...offers];
                    updated[i].company_id = e.target.value;
                    setOffers(updated);
                  }} onBlur={() => putOffer(i, o.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2 hover:bg-rouge hover:cursor-pointer" onClick={ () => deleteOffer(o.id) }><div className="flex w-fit mx-auto"><Trash /></div></td>
                </tr>
              ))}
          </tbody>
        </table>
        <button className="mt-5 m-auto bg-orange px-10 rounded-xl text-white text-[24px]" onClick={() => addOffer() }>+</button>

        <table className="table-auto w-full border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden mt-20">
          <caption className="caption-top text-xl font-semibold mb-4 text-gray-800">
            Entreprises
          </caption>
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">ID</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Nom</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Adresse</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Secteur</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Logo</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Supprimer</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
              { companies.map((c, i) => (
                <tr key={c.id} className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-colors">
                  <td className="border border-gray-300 px-4 py-2">{c.id}</td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={c.name} onChange={(e) => {
                    const updated = [...companies];
                    updated[i].name = e.target.value;
                    setCompanies(updated);
                  }} onBlur={() => putCompany(i, c.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={c.address} onChange={(e) => {
                    const updated = [...companies];
                    updated[i].address = e.target.value;
                    setCompanies(updated);
                  }} onBlur={() => putCompany(i, c.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={c.sector} onChange={(e) => {
                    const updated = [...companies];
                    updated[i].sector = e.target.value;
                    setCompanies(updated);
                  }} onBlur={() => putCompany(i, c.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><textarea value={c.description} onChange={(e) => {
                    const updated = [...companies];
                    updated[i].description = e.target.value;
                    setCompanies(updated);
                  }} onBlur={() => putCompany(i, c.id) }></textarea></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={c.logo == null ? "" : c.logo} onChange={(e) => {
                    const updated = [...companies];
                    updated[i].logo = e.target.value;
                    setCompanies(updated);
                  }} onBlur={() => putCompany(i, c.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2 hover:bg-rouge hover:cursor-pointer" onClick={ () => deleteCompany(c.id) }><div className="flex w-fit mx-auto"><Trash /></div></td>
                </tr>
              ))}
          </tbody>
        </table>
        <button className="mt-5 bg-orange m-auto px-10 rounded-xl text-white text-[24px]" onClick={ () => addCompany() }>+</button>

        <table className="table-auto w-full border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden mt-20">
          <caption className="caption-top text-xl font-semibold mb-4 text-gray-800">
            Candidatures
          </caption>
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">ID</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Prénom</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Nom</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Statut</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Mail</th>
              <th className="border border-gray-300 px-4 py-2 text-left">CV</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Message</th>
              <th className="border border-gray-300 px-4 py-2 text-left">ID Utilisateur</th>
              <th className="border border-gray-300 px-4 py-2 text-left">ID Offre</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Supprimer</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
              { applications.map((a, i) => (
                <tr key={a.id} className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-colors">
                  <td className="border border-gray-300 px-4 py-2">{a.id}</td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={a.firstName} onChange={(e) => {
                    const updated = [...applications];
                    updated[i].firstName = e.target.value;
                    setApplications(updated);
                  }} onBlur={() => putApplication(i, a.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={a.lastName} onChange={(e) => {
                    const updated = [...applications];
                    updated[i].lastName = e.target.value;
                    setApplications(updated);
                  }} onBlur={() => putApplication(i, a.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={a.status} onChange={(e) => {
                    const updated = [...applications];
                    updated[i].status = e.target.value;
                    setApplications(updated);
                  }} onBlur={() => putApplication(i, a.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={a.mail} onChange={(e) => {
                    const updated = [...applications];
                    updated[i].mail = e.target.value;
                    setApplications(updated);
                  }} onBlur={() => putApplication(i, a.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={a.cv} onChange={(e) => {
                    const updated = [...applications];
                    updated[i].cv = e.target.value;
                    setApplications(updated);
                  }} onBlur={() => putApplication(i, a.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={a.message} onChange={(e) => {
                    const updated = [...applications];
                    updated[i].message = e.target.value;
                    setApplications(updated);
                  }} onBlur={() => putApplication(i, a.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2">{a.user_id}</td>
                  <td className="border border-gray-300 px-4 py-2">{a.offer_id}</td>
                  <td className="border border-gray-300 px-4 py-2 hover:bg-rouge hover:cursor-pointer"
                  onClick={(e) => deleteApplication(a.id) }><div className="flex w-fit mx-auto"><Trash /></div></td>
                </tr>
              ))}
          </tbody>
        </table>
        <button className="mt-5 bg-orange m-auto px-10 rounded-xl text-white text-[24px]" onClick={ () => addApplication() }>+</button>

        <table className="table-auto w-full border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden mt-20">
          <caption className="caption-top text-xl font-semibold mb-4 text-gray-800">
            Utilisateurs
          </caption>
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm font-semibold">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">ID</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Mail</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Mot de passe</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Prénom</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Nom de famille</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Téléphone</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Adresse</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Domaines</th>
              <th className="border border-gray-300 px-4 py-2 text-left">ID Entreprise</th>
              <th className="border border-gray-300 px-4 py-2 text-left">Supprimer</th>
            </tr>
          </thead>

          <tbody className="text-gray-800">
              { users.map((u, i) => (
                <tr key={u.id} className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition-colors">
                  <td className="border border-gray-300 px-4 py-2">{u.id}</td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.mail} onChange={(e) => {
                    const updated = [...users];
                    updated[i].mail = e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.password} onChange={(e) => {
                    const updated = [...users];
                    updated[i].password = e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.firstName} onChange={(e) => {
                    const updated = [...users];
                    updated[i].firstName = e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.lastName} onChange={(e) => {
                    const updated = [...users];
                    updated[i].lastName = e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.phone == null ? "-" : u.phone} onChange={(e) => {
                    const updated = [...users];
                    updated[i].phone = e.target.value == "-" ? null : e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.address == null ? "-" : u.address} onChange={(e) => {
                    const updated = [...users];
                    updated[i].address = e.target.value == "-" ? null : e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.domain == null ? "-" : u.domain} onChange={(e) => {
                    const updated = [...users];
                    updated[i].domain = e.target.value == "-" ? null : e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2"><input type="text" value={u.company_id == null ? -1 : u.company_id } onChange={(e) => {
                    const updated = [...users];
                    updated[i].company_id = e.target.value == -1 ? null : e.target.value;
                    setUsers(updated);
                  }} onBlur={() => putUser(i, u.id) }/></td>
                  <td className="border border-gray-300 px-4 py-2 hover:bg-rouge hover:cursor-pointer"
                  onClick={(e) => deleteUser(u.id) }><div className="flex w-fit mx-auto"><Trash /></div></td>
                </tr>
              ))}
          </tbody>
        </table>
        <button className="mt-5 bg-orange m-auto px-10 rounded-xl text-white text-[24px] mb-20" onClick={ () => addUser() }>+</button>
      </main>
      <Footer />
    </div>
  )
}
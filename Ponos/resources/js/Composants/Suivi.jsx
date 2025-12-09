  import { useState, useEffect } from "react";
  import { ApplicationCardProfile } from "../Composants/ApplicationCardProfile";
  import { OfferCardProfile } from "../Composants/OfferCardProfile";
  import { ApplicationsListProfile } from "../Composants/ApplicationsListProfile";
  
  export function Suivi({user}) {
      const [offers, setOffers] = useState([]);
      const [applications, setApplications] = useState([]);
      const [displayedApplications, setDisplayedApplications] = useState(-1);
      useEffect(() => {
          async function loadContent() {
              try
              {
                if (user.company_id != null)
                {
                    const repOffers = await fetch("/api/companyOffers/" + user.company_id);
                    const dataOffers = await repOffers.json();
                    setOffers(dataOffers);
                  }
                else
                {
                    const repApplications = await fetch("/api/applications");
                    const dataApplications = await repApplications.json();
                    setApplications(dataApplications);
                }
              }
              catch (err)
              {
                  console.log(err);
              }
          }
          loadContent();
      }, []);
      return (
          <div className="md:col-span-2 md:mr-5 flex flex-col items-center md:py-[10vh]">
                        {" "}
                        <h1 className="hidden md:block font-body text-noir text-center text-6xl">
                            {" "}
                            Bonjour,{" "}
                            <strong className="font-heading text-noir text-6xl">
                                {" "}
                                {user.lastName} {user.firstName}{" "}
                            </strong>{" "}
                        </h1>{" "}
                        {offers.length > 0 ? (
                            <div className="col-span-2 md:mr-5 flex flex-col items-center md:py-[10vh]">
                                {" "}
                                <div className="border border-noir p-10 rounded-2xl w-3/4 md:w-[30vw] flex flex-col items-center mt-[5vh] mb-[5vh]">
                                    {" "}
                                    <p className="font-body text-3xl text-noir">
                                        {" "}
                                        <strong className="font-heading mr-4">
                                            {offers.length}
                                        </strong>{" "}
                                        Offre{offers.length > 0 ? "s" : ""} en
                                        cours{" "}
                                    </p>{" "}
                                </div>{" "}
                                <h2 className="font-body text-noir text-3xl">
                                    {" "}
                                    {displayedApplications == -1
                                        ? "Mes offres"
                                        : "Candidats"}{" "}
                                </h2>{" "}
                                {displayedApplications == -1 ? (
                                    <div className="grid font-body md:grid-cols-2 gap-8 w-full px-[10vw] py-[5vh]">
                                        {" "}
                                        {offers.map((offer) => (
                                            <OfferCardProfile
                                                key={offer.id}
                                                offer={offer}
                                                setDisplayedApplications={
                                                    setDisplayedApplications
                                                }
                                            />
                                        ))}{" "}
                                    </div>
                                ) : (
                                    <ApplicationsListProfile
                                        offer_id={displayedApplications}
                                        setDisplayedApplications={
                                            setDisplayedApplications
                                        }
                                    />
                                )}{" "}
                            </div>
                        ) : (
                            <div className="col-span-2 md:mr-5 flex flex-col items-center md:py-[10vh]">
                                {" "}
                                <div className="border border-noir p-10 rounded-2xl w-3/4 md:w-[30vw] flex flex-col items-center mt-[5vh] mb-[5vh]">
                                    {" "}
                                    <p className="font-body text-3xl text-noir">
                                        {" "}
                                        <strong className="font-heading mr-4">
                                            {applications.length}
                                        </strong>{" "}
                                        Candidature
                                        {applications.length > 0 ? "" : "s"} en
                                        cours{" "}
                                    </p>{" "}
                                </div>{" "}
                                <h2 className="font-body text-noir text-3xl">
                                    {" "}
                                    Mes candidatures{" "}
                                </h2>{" "}
                                <div className="grid font-body md:grid-cols-2 gap-8 w-full px-[10vw] py-[5vh]">
                                    {" "}
                                    {applications.map((app) => (
                                        <ApplicationCardProfile
                                            key={app.id}
                                            application={app}
                                        />
                                    ))}{" "}
                                </div>{" "}
                            </div>
                        )}{" "}
                    </div>
      );
  }
  
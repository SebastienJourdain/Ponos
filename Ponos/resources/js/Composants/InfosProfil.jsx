  import { ModaleModifInfos } from "../Composants/ModaleModifInfos";
  import { ModaleDelete } from "../Composants/ModaleDelete";
  
  export function InfosProfil({user}) {

      return (
          <div className="font-body bg-noir h-full text-fond px-8 py-[10vh] flex flex-col items-center md:rounded-tr-2xl">
                          {" "}
                          <img
                              src="img/userProfile.svg"
                              alt="icone de photo de profil"
                          />{" "}
                          <div className="border border-fond w-full lg:w-80 break-words px-5 rounded-md mt-8">
                              {" "}
                              <p>{user.lastName}</p>{" "}
                          </div>{" "}
                          <div className="border border-fond w-full lg:w-80 break-words px-5 rounded-md mt-8">
                              {" "}
                              <p>{user.firstName}</p>{" "}
                          </div>{" "}
                          <div className="border border-fond w-full lg:w-80 break-words px-5 rounded-md mt-8">
                              {" "}
                              <p>{user.address}</p>{" "}
                          </div>{" "}
                          {(user.company_id == -1 || user.company_id == null) ?<div className="border border-fond w-full lg:w-80 break-words px-5 rounded-md mt-8">
                              {" "}
                              <p>{user.phone}</p>{" "}
                          </div>: ""}
                          {(user.company_id == -1 || user.company_id == null) ?<div className="border border-fond w-full lg:w-80 break-words px-5 rounded-md mt-8">
                              {" "}
                              <p>
                                  Recherche un job dans les domaines {user.domain}
                              </p>{" "}
                          </div>: ""}
                          <div className="border border-fond w-full lg:w-80 break-words px-5 rounded-md mt-8">
                              {" "}
                              <p>{user.mail}</p>{" "}
                          </div>{" "}
                          
                           {(user.company_id == -1 || user.company_id == null) ? <ModaleModifInfos user={user} /> : ""}

                          <ModaleDelete user={user} />
                      </div>
      );
  }
  
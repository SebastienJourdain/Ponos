<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApplicationsController
{
    //Retourne les candidatures liées à l'utilisateur dont l'id est contenu dans le token
    public function getApplications(Request $request)
    {
        //Si la requête provient d'un admin on retourne toutes les candidatures
        if ($request->attributes->get('adm') == 1)
        {
            $applications = DB::table("applications")->get();
        }
        //Sinon on retourne les candidatures liées au compte
        else
        {
            $applications = DB::table("applications")
            ->join("offers", "offers.id", "=", "applications.offer_id")
            ->join("companies", "companies.id", "=", "offers.company_id")
            ->where("user_id", $request->attributes->get('id'))
            ->select(["applications.*", "offers.name as offer_name", "offers.type as offer_type", "companies.name as company_name", "companies.logo as company_logo"])
            ->get();
        }
        return response()->json($applications);
    }

    //Récupère la candidature associée à l'id donné si le user_id correspond au token
    public function getApplication(Request $request)
    {
        $id = $request->route("id");
        $application = DB::table("applications")
        ->join("offers", "offers.id", "=", "applications.offer_id")
        ->where("id", $id)
        ->where("user_id", $request->attributes->get('id'))
        ->select(["applications.*", "offers.*"])
        ->get()->first();
        return response()->json($application);
    }

    //Récupère les candidatures associées à l'offre dont l'id est donné dans la route
    public function getApplicationsWithOffer(Request $request)
    {
        $id = $request->route("id");
        $offer = DB::table("offers")->where("id", $id)->get()->first();
        $user = DB::table("users")->where("id", $request->attributes->get('id'))->get()->first();
        if ($offer == null || $user == null) return response()->json(["message" => "Offre non trouvé"], 404);
        if ($request->attributes->get('adm') != 1 && $offer->company_id != $user->company_id) return response()->json(["message" => "Non autorisé"], 402);
        $application = DB::table("applications")
        ->where("offer_id", $id)
        ->where("status", "<>", "Brouillon")
        ->get();
        return response()->json($application);
    }

    public function putApplication(Request $request)
    {
        //Récupération de l'id dans la route de la requête et de la candidature liée à cet id
        $id = $request->route("id");
        $application = DB::table("applications")->where("id", $id)->get()->first();

        //Si l'utilisateur qui formule la requête n'est pas admin ou qu'il n'est pas le créateur de la candidature on retourne un échec
        if ($request->attributes->get('adm') != 1 && $application->user_id != $request->attributes->get('id')) return response()->json(["message" => "Non autorisé"], 402);

        //On met à jour la candidature
        DB::table("applications")->where("id", $id)->update([
            "cv" => $request->input("cv", ""),
            "message" => $request->input("message", ""),
            "status" => $request->input("status", ""),
            "firstName" => $request->input("firstName", ""),
            "lastName" => $request->input("lastName", "")
        ]);

        return response()->json(["message" => "Candidature $id modifiée"], 200);
    }
    public function putStatusApplication(Request $request)
    {
        //Récupération de l'id dans la route de la requête et de la candidature liée à cet id
        $id = $request->route("id");
        $application = DB::table("applications")->where("id", $id)->get()->first();
        $offer = DB::table("offers")->where("id", $application->offer_id)->get()->first();
        $user = DB::table("users")->where("id", $request->attributes->get('id'))->get()->first();
        if ($offer == null || $user == null) return response()->json(["message" => "Offre non trouvé"], 404);

        //Si l'utilisateur qui formule la requête n'est pas admin ou qu'il n'est pas le créateur de la candidature on retourne un échec
        if ($request->attributes->get('adm') != 1 && $application->user_id != $request->attributes->get('id') && $offer->company_id != $user->company_id) return response()->json(["message" => "Non autorisé"], 402);

        //On met à jour le statut de la candidature
        DB::table("applications")->where("id", $id)->update(["status" => $request->input("status", "")]);

        return response()->json(["message" => "Statut de la candidature $id modifié"], 200);
    }

    public function deleteApplication(Request $request)
    {
        $id = $request->route("id");

        //Seul l'administrateur ou son créateur peut supprimer une candidature
        $offer = DB::table("applications")->where("id", $id)->get()->first();

        if ($request->attributes->get('adm') != 1 && $application->user_id != $request->attributes->get('id')) return response()->json(["message" => "Non autorisé"], 402);
        
        DB::table("applications")->where("id", $id)->delete();
        return response()->json(["message" => "Suppression OK"], 200);
    }
    public function addEmptyApplication(Request $request)
    {
        //Seul l'administrateur peut créer une candidature vide
        if ($request->attributes->get('adm') != 1) return response()->json(["message" => "Non autorisé"], 402);

        DB::table("applications")->insert([
            "cv" => "-",
            "firstName" => "-",
            "lastName" => "-",
            "mail" => "-",
            "message" => "-",
            "status" => "-",
            "offer_id" => 4,
            "user_id" => 2
        ]);
        return response()->json(["message" => "Ajout OK"], 200);
    }
    public function addApplication(Request $request)
    {
        //On récupère l'id de l'utilisateur qui fait la requête
        $user_id = $request->attributes->get('id');

        //Si aucun fichier CV n'est présent dans la requête on retourne une erreur
        if ($request->hasFile("cv"))
        {
            $cv = $request->file("cv");
            if ($cv->getSize() > (5 * 1025 * 1024))
            {
                return response()->json(["message" => "La taille du CV ne doit pas dépasser 5 Mo"], 400);
            }
            $message = $request->input("message", "");
            $firstName = $request->input("firstName", "");
            $lastName = $request->input("lastName", "");
            $mail = $request->input("mail", "");
            $offer_id = $request->input("offer_id", -1);

            if ($offer_id == -1) return response()->json(["message" => "L'offre n'existe plus'"], 404);
            else if ($message == "") return response()->json(["message" => "Le message ne doit pas être vide"], 400);
            else if ($firstName == "") return response()->json(["message" => "Le prénom ne doit pas être vide"], 400);
            else if ($lastname == "") return response()->json(["message" => "Le nom ne doit pas être vide"], 400);
            else if ($mail == "") return response()->json(["message" => "Le mail ne doit pas être vide"], 400);

            $path = $cv->store("public/curriculum_vitaes");
        }
        else
        {
            return response()->json(["message" => "Fichier manquant"], 400);
        }

        DB::table("applications")->insert([
            "cv" => $path,
            "message" => $message,
            "firstName" => $firstName,
            "lastName" => $lastName,
            "mail" => $mail,
            "offer_id" => $offer_id,
            "user_id" => $user_id
        ]);
        return response()->json(["message" => "Ajout de la candidature par $user_id OK"], 200);
    }
}
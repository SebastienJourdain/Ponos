<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class OffersController
{
    //Lance une requête avec les paramètres spécifiés dans la requête GET et renvoi les offres concernées
    //sous forme de tableau json
    public function getOffers(Request $request)
    {
        $keyWord = $request->query("keyWord", "");
        $location = $request->query("location", "");
        //On récupère toutes les offres et on ajoute dans le résultat 
        $offers = DB::table("offers")
        ->join("companies", "offers.company_id", "=", "companies.id")
        ->select("offers.*", "companies.address as address", "companies.name as company_name", "companies.logo as logo")
        ->where(
            function ($q) use($keyWord) { $q->where("offers.name", "LIKE", "%" . $keyWord . "%")
                                            ->orwhere("offers.sector", "LIKE", "%" . $keyWord . "%"); })
        ->where("companies.address", "LIKE", "%" . $location . "%")
        ->get();
        return response()->json($offers);
    }

    //Récupère l'offre associée à l'id donné, ainsi que l'adresse et le nom de l'entreprise
    public function getOffer($id)
    {
        $offer = DB::table("offers")
        ->join("companies", "offers.company_id", "=", "companies.id")
        ->select("offers.*", "companies.address as address", "companies.name as company_name", "companies.logo as logo")
        ->where("offers.id", $id)
        ->get();
        return response()->json($offer);
    }

    public function putOffer(Request $request)
    {
        $id = $request->route("id");
        $offer = DB::table("offers")->where("id", $id)->get()->first();
        $user = DB::table("users")->where("id", $request->attributes->get('id'))->get()->first();

        if ($request->attributes->get('adm') != 1 && $offer->company_id != $user->company_id) return response()->json(["message" => "Non autorisé"], 402);

        DB::table("offers")->where("id", $id)->update([
            "name" => $request->input("name", ""),
            "sector" => $request->input("sector", ""),
            "salary" => $request->input("salary", ""),
            "type" => $request->input("type", ""),
            "duration" => $request->input("duration", ""),
            "experience" => $request->input("experience", ""),
            "profil" => $request->input("profil", ""),
            "description" => $request->input("description", ""),
            "mission" => $request->input("mission", ""),
            "company_id" => $request->input("company_id", -1)
        ]);

        return response()->json(["message" => "Offre $id modifiée"], 200);
    }

    public function deleteOffer(Request $request)
    {
        $id = $request->route("id");

        //Seul l'administrateur ou son créateur peut supprimer une offre
        $offer = DB::table("offers")->where("id", $id)->get()->first();
        $user = DB::table("users")->where("id", $request->attributes->get("id"))->get()->first();

        if ($request->attributes->get('adm') != 1 && $user->company_id != $offer->company_id) return response()->json(["message" => "Non autorisé"], 402);
        
        DB::table("offers")->where("id", $id)->delete();
        return response()->json(["message" => "Suppression OK"], 200);
    }
    public function addEmptyOffer(Request $request)
    {
        //Seul l'administrateur peut créer une offre vide
        if ($request->attributes->get('adm') != 1) return response()->json(["message" => "Non autorisé"], 402);

        DB::table("offers")->insert([
            "name" => "-",
            "sector" => "-",
            "type" => "-",
            "description" => "-",
            "company_id" => 2,
            "mission" => "-"
        ]);
        return response()->json(["message" => "Ajout OK"], 200);
    }
    public function addOffer(Request $request)
    {
        $user = DB::table("users")->where("id", $request->attributes->get("id"))->get()->first();
        //Seul l'administrateur peut créer une offre vide
        if ($request->attributes->get('adm') != 1 && $user->company_id == null) return response()->json(["message" => "Non autorisé"], 402);

        DB::table("offers")->insert([
            "name" => $request->input("name", ""),
            "sector" => $request->input("sector", ""),
            "salary" => $request->input("salary", 0),
            "type" => $request->input("type", ""),
            "duration" => $request->input("duration", ""),
            "experience" => $request->input("experience", ""),
            "profil" => $request->input("profil", ""),
            "description" => $request->input("description", ""),
            "mission" => $request->input("mission", ""),
            "company_id" => $user->company_id
        ]);
        return response()->json(["message" => "Ajout OK"], 200);
    }
}
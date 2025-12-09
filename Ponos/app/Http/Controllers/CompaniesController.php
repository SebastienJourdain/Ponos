<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class CompaniesController
{
    //Lance une requête avec les paramètres spécifiés dans la requête GET et renvoi les entreprises concernées
    //sous forme de tableau json
    public function getCompanies(Request $request)
    {
        $keyWord = $request->query("keyWord", "");
        $location = $request->query("location", "");
        $companies = DB::table("companies")
        //LEFT JOIN pour garder les entreprises sans offre
        ->leftJoin('offers', 'offers.company_id', '=', 'companies.id')
        //On récupère tous les éléments de l'entreprise et on ajout un élément offers_count égal au nombre d'offres de l'entreprise
        ->select(
            'companies.*',
            DB::raw('COUNT(offers.id) AS offers_count')
        )
        //On utilise LIKE pour trouver les entreprises qui ont le mot-clef donné dans leur nom ou leur domaine
        ->where(function ($q) use ($keyWord) {
            $q->where('companies.name', 'LIKE', "%{$keyWord}%")
            ->orWhere('companies.sector', 'LIKE', "%{$keyWord}%");
        })
        //On utilise encore LIKE pour affiner la recherche avec la localisation
        ->where('companies.address', 'LIKE', "%{$location}%")
        //On regroupe les résultats par ID d'entreprise
        ->groupBy('companies.id')
        ->get();
        return response()->json($companies);
    }

    public function getCompany($id)
    {
        $company = DB::table("companies")->where("id", $id)->get()->first();
        return $company;
    }

    //Lance une requête pour récupérer l'entreprise correspondant à l'id spécifié dans la requête et la renvoi
    //au format json
    public function getCompanyOffers($id)
    {
        $offers = DB::table("offers")->where("company_id", $id)->get();
        return $offers;
    }

    public function putCompany(Request $request)
    {
        //On récupère l'id de l'entreprise donné dans la route, l'entreprise qui y correspond et l'utilisateur qui fait la requête
        $id = $request->route("id");
        $company = DB::table("companies")->where("id", $id)->get()->first();
        $user = DB::table("users")->where("id", $request->attributes->get('id'))->get()->first();

        //Si l'utilisateur n'est pas l'utilisateur entreprise ou un admin => erreur 402
        if ($request->attributes->get('adm') != 1 && $company->id != $user->company_id) return response()->json(["message" => "Non autorisé"], 402);

        //Modification de l'entreprise
        DB::table("companies")->where("id", $id)->update([
            "name" => $request->input("name", ""),
            "sector" => $request->input("sector", ""),
            "address" => $request->input("address", ""),
            "description" => $request->input("description", ""),
            "logo" => $request->input("logo", "")
        ]);

        return response()->json(["message" => "Entreprise $id modifiée"], 200);
    }
    public function deleteCompany(Request $request)
    {
        //Seul l'administrateur peut supprimer une entreprise
        if ($request->attributes->get('adm') != 1) return response()->json(["message" => "Non autorisé"], 402);
        
        $id = $request->route("id");
        DB::table("companies")->where("id", $id)->delete();
        return response()->json(["message" => "Suppression OK"], 200);
    }
    public function addEmptyCompany(Request $request)
    {
        //Seul l'administrateur peut créer une entreprise
        if ($request->attributes->get('adm') != 1) return response()->json(["message" => "Non autorisé"], 402);

        DB::table("companies")->insert([
            "name" => "-",
            "sector" => "-",
            "address" => "-",
            "description" => "-"
        ]);
        return response()->json(["message" => "Ajout OK"], 200);
    }
}
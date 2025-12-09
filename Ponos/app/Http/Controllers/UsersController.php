<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Facades\JWTFactory;

class UsersController
{
    //Fonction pour connecter un utilisateur, vérifie mail et mot de passe puis retourne un token dans les cookies
    public function logUser(Request $request)
    {
        $mail = (string) $request->input('mail', '');
        $pass = (string) $request->input('password', '');
        //Récupère le user associé au mail
        $user = DB::table("users")->where("mail", $mail)->first();
        //Vérifie que l'utilisateur existe et que les mots de passes correspondent
        if (!$user)
        {
            return response()->json(["message" => "Mauvais mail"], 401);
        }
        else if (!Hash::check($pass, $user->password))
        {
            return response()->json(["message" => "Mauvais mot de passe"], 401);
        }

        //Contenu du token
        $claim = [ "sub" => $user->id, "adm" => $user->admin ];
        $payload = JWTFactory::customClaims($claim)->make();
        //Génération du token
        $token = JWTAuth::encode($payload)->get();

        //Retourne le token dans un objet respectant la convention OAuth-like
        return response()->json(["message" => "ok"])->cookie("access_token", $token, config('jwt.ttl'), '/', null, false, true, false, 'Strict');
    }
    //Fonction pour créer un utilisateur, set le company_id à -1 pour les particuliers
    public function regUser(Request $request)
    {
        $mail = (string) $request->input('mail', '');
        $pass = (string) $request->input('password', '');
        $firstName = (string) $request->input('firstName', '');
        $lastName = (string) $request->input('lastName', '');
        $phone = (string) $request->input('phone', '');
        $address = (string) $request->input('address', '');
        $domain = (string) $request->input('domain', '');
        $company_id = (int) $request->input('company_id', -1);

        //Vérifie que le mail n'est pas déjà utilisé
        $user = DB::table("users")->where("mail", $mail)->first();
        if ($user)
        {
            return response()->json(["message" => "Mail déjà utilisé"], 409);
        }

        if ($mail == '' || $pass == '' || $firstName == '' || $lastName == '')
        {
            return response()->json(["message" => "Champs manquant"], 400);
        }

        //Hachage du mot de passe pour ne pas le stocker en clair
        $hashedPass = Hash::make($pass);

        try
        {
            $values = [
                "mail" => $mail,
                "password" => $hashedPass,
                "firstName" => $firstName,
                "lastName" => $lastName,
                "phone" => $phone,
                "address" => $address,
                "domain" => $domain,
                "company_id" => $company_id == -1 ? NULL : $company_id
            ];
            $id = DB::table("users")->insertGetId($values);

            //Contenu du token
            $claim = [ "sub" => $id ];
            $payload = JWTFactory::customClaims($claim)->make();
            //Génération du token
            $token = JWTAuth::encode($payload)->get();

            //Retourne le token dans un objet respectant la convention OAuth-like
            return response()->json(["message" => "ok"])->cookie("access_token", $token, config('jwt.ttl'), '/', null, false, true, false, 'Strict');
        }
        catch (Illuminate\Database\QueryException $e)
        {
            return response()->json(["message" => $e->getMessage()], 500);
        }
    }
    //Fonction pour récupérer l'utilisateur dont l'id est fourni dans la route ('/api/user/{id})
    public function getUser(Request $request)
    {
        $id = $request->attributes->get('id');
        $user = DB::table("users")
        ->select("id", "mail", "firstName", "lastName", "phone", "address", "domain", "company_id")
        ->where("id", $id)->get()->first();
        return response()->json($user);
    }
    //Fonction pour récupérer l'ensemble des utilisateurs
    public function getUsers(Request $request)
    {
        $users = DB::table("users")->get();
        return response()->json($users);
    }
    //Fonction pour supprimer l'utilisateur dont l'id est fourni dans la route (/api/user/{id})
    public function deleteUser(Request $request)
    {
        $id = $request->route("id");

        if ($request->attributes->get('adm') != 1 && $id != $request->attributes->get('id')) return response()->json(["message" => "Non autorisé"], 402);
        
        DB::table("users")->where("id", $id)->delete();

        if ($request->attributes->get('adm') == 1) return response()->json(["message" => "Suppression OK"], 200);
        else return response()->json(["message" => "Suppression OK"], 200)->withoutCookie("access_token");
    }
    //Fonction pour modifier l'utilisateur dont l'id est fourni dans la route (/api/user/{id})
    public function putUser(Request $request)
    {
        $id = $request->route("id");
        $user = DB::table("users")->where("id", $id)->get()->first();

        //Vérification que la requête provient d'un admin ou du l'utilisateur en question
        if ($request->attributes->get('adm') != 1 && $request->attributes->get('id') != $id) return response()->json(["message" => "Non autorisé"], 402);

        //Vérification de la modification du mot de passe, si c'est un nouveau il faut le hacher
        $newPass = $request->input("password", $user->password);
        if ($newPass == "") $newPass = $user->password;
        else if ($newPass != $user->password)
        {
            //Hachage du nouveau mdp
            $newPass = Hash::make($newPass);
        }

        DB::table("users")->where("id", $id)->update([
            "mail" => $request->input("mail", ""),
            "password" => $newPass,
            "firstName" => $request->input("firstName", ""),
            "lastName" => $request->input("lastName", ""),
            "phone" => $request->input("phone", ""),
            "address" => $request->input("address", ""),
            "domain" => $request->input("domain", ""),
            "company_id" => $request->input("company_id", null)
        ]);

        return response()->json(["message" => "Utilisateur $id modifiée"], 200);
    }
    public function addEmptyUser(Request $request)
    {
        //Seul l'administrateur peut créer un user vide
        if ($request->attributes->get('adm') != 1) return response()->json(["message" => "Non autorisé"], 402);

        DB::table("users")->insert([
            "mail" => "-",
            "password" => "-",
            "firstName" => "-",
            "lastName" => "-",
            "admin" => 0
        ]);
        return response()->json(["message" => "Ajout OK"], 200);
    }
}
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Log;

class CheckTokenUser
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = null;
        $path = $request->path();

        // Vérif du header Authorization: Bearer (à enlever si non utilisé)
        if ($auth = $request->header('Authorization'))
        {
            if (preg_match('/^Bearer\s+(.+)/i', $auth, $m)) $token = $m[1];
        }

        // Vérif des cookies
        if (!$token && $request->cookies->has('access_token'))
        {
            $token = $request->cookies->get('access_token');
        }

        if ($token != null)
        {
            try
            {
                //Vérification du token et extraction de l'id
                JWTAuth::setToken($token)->checkOrFail();
                $payload = JWTAuth::setToken($token)->getPayload();
                $userId = $payload->get('sub');
                $adm = $payload->get('adm');
                //Set de l'attribut "id" de la requête
                $request->attributes->set('id', $userId);
                $request->attributes->set('adm', $adm);
            }
            catch (\Throwable $e)
            {
                Log::warning('Erreur CheckToken : '.$e->getMessage());
                return response()->json(["message" => "Token invalide"], 402)->withoutCookie("access_token");
            }
        }
        else
        {
            return response()->json(["message" => "Aucun utilisateur connecté"], 402);
        }

        return $next($request);
    }
}

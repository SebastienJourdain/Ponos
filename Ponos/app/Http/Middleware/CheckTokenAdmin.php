<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Log;

class CheckTokenAdmin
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

                if ($payload->get('adm') == 1)
                {
                    return $next($request);
                }
            }
            catch (\Throwable $e)
            {
                Log::warning('Erreur CheckToken : '.$e->getMessage());
                return response()->json(["message" => $e->getMessage()], 500)->withoutCookie("access_token");
            }
        }

        return response()->json(["message" => "Non autorisé"], 402);
    }
}

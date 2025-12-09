<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Log;

class CheckToken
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
                JWTAuth::setToken($token)->checkOrFail();
                $payload = JWTAuth::setToken($token)->getPayload();
                $adm = $payload->get("adm");
                switch ($path)
                {
                    case "login":
                        if ($adm == 1) return redirect("/admin");
                        else return redirect("/dashboard");
                    case "dashboard":
                        if ($adm == 1) return redirect("/admin");
                        return $next($request);
                    case "admin":
                        if ($adm == 1) return $next($request);
                        else return redirect("/dashboard");
                    default:
                        return redirect("/dashboard");
                }
            }
            catch (\Throwable $e)
            {
                Log::warning('Erreur CheckToken : '.$e->getMessage());
                return response()->json(["message" => "Token invalide"])->withoutCookie("access_token");
            }
        }

        switch ($path)
        {
            case "dashboard":
                return redirect("/login");
            case "admin":
                return redirect("/login");
            default:
                return $next($request);
        }
    }
}

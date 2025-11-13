import { SvelteKitAuth } from "@auth/sveltekit"
import Authentik from "@auth/sveltekit/providers/authentik";
import { AUTHENTIK_CLIENT_ISSUER, AUTHENTIK_CLIENT_SECRET, AUTHENTIK_CLIENT_ID } from "$env/static/private"

export const { handle} = SvelteKitAuth({
    providers: [
        Authentik({
            clientId: AUTHENTIK_CLIENT_ID,
            clientSecret: AUTHENTIK_CLIENT_SECRET,
            issuer: AUTHENTIK_CLIENT_ISSUER
        })
    ]
})
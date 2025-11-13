<script>
    import { page } from "$app/state"
    import {signIn, signOut} from "@auth/sveltekit/client";

    console.log(page.data.session)
    const user = page.data.session?.user
</script>

<p class="text-2xl font-bold">SvelteKit Auth Example</p>
{#if user}
    <p>You are logged in as {user.name}</p>
    <button onclick={() => {
        signOut()
    }}>Sign out</button>
{:else}
    <button onclick={() => {
        signIn("authentik")
    }}>Sign in</button>
{/if}
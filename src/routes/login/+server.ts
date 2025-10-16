import { redirect } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { generateRandomString } from "$lib/utils";
import { SPOTIFY_CLIENT_ID } from "$env/static/private";

export const GET: RequestHandler = ({ url }) => {
	const state = generateRandomString(16);
	const scope = "user-read-private user-read-email";

	const queryParams = new URLSearchParams({
		response_type: "code",
		client_id: SPOTIFY_CLIENT_ID,
		scope: scope,
		redirect_uri: "http://127.0.0.1:5173/callback",
		state: state,
	});

	redirect(303, "https://accounts.spotify.com/authorize?" + queryParams);
};

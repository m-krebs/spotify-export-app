import { error } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import {
	REDIRECT_URI,
	SPOTIFY_ACCOUNTS_API,
	SPOTIFY_CLIENT_ID,
	SPOTIFY_CLIENT_SECRET,
} from "$env/static/private";

export const GET: RequestHandler = async ({ url, fetch }) => {
	const err = url.searchParams?.get("error");
	if (err) {
		error(400, { message: err });
	}

	const code = url.searchParams?.get("code");

	if (!code) {
		error(400, { message: "Something went wrong" });
	}

	// TODO: compare state code to avoid xss attacks
	const base = Buffer.from(
		`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`,
	).toString("base64");

	const res = await fetch(`${SPOTIFY_ACCOUNTS_API}/token`, {
		method: "POST",
		headers: {
			"Content-Type": "application/x-www-form-urlencoded",
			Authorization: `Basic ${base}`,
		},
		body: new URLSearchParams({
			grant_type: "authorization_code",
			code: code,
			redirect_uri: REDIRECT_URI,
		}),
	});

	if (!res.ok) {
		console.error(res.statusText);
		error(400, { message: "something went wrong" });
	}

	return new Response(String(JSON.stringify(res)));
};

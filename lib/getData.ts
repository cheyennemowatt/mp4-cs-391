"use server"
const MUSEUM_API_KEY = process.env.MUSEUM_API_KEY;

export default async function getArtworks() {
    const res = await fetch(
        `https://api.harvardartmuseums.org/object?apikey=${MUSEUM_API_KEY}&hasimage=1&size=100`
    );

    if (!res.ok) {
        throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
    }

    return await res.json();
}
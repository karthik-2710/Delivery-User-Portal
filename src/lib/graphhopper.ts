const API_KEY = import.meta.env.VITE_GRAPHHOPPER_API_KEY;

export interface Coordinates {
    lat: number;
    lng: number;
    name: string;
}

export async function getCoordinates(query: string): Promise<Coordinates | null> {
    if (!API_KEY) {
        console.error("VITE_GRAPHHOPPER_API_KEY is missing");
        return null;
    }

    try {
        const response = await fetch(
            `https://graphhopper.com/api/1/geocode?q=${encodeURIComponent(query)}&limit=1&key=${API_KEY}`
        );

        if (!response.ok) throw new Error("Geocoding failed");

        const data = await response.json();
        if (data.hits && data.hits.length > 0) {
            const hit = data.hits[0];
            return {
                lat: hit.point.lat,
                lng: hit.point.lng,
                name: hit.name
            };
        }
        return null;
    } catch (error) {
        console.error("Error fetching coordinates:", error);
        return null;
    }
}

export async function getDistance(from: Coordinates, to: Coordinates): Promise<number | null> {
    if (!API_KEY) {
        console.error("VITE_GRAPHHOPPER_API_KEY is missing");
        return null;
    }

    try {
        const response = await fetch(
            `https://graphhopper.com/api/1/route?point=${from.lat},${from.lng}&point=${to.lat},${to.lng}&vehicle=car&locale=en&calc_points=false&key=${API_KEY}`
        );

        if (!response.ok) throw new Error("Routing failed");

        const data = await response.json();
        if (data.paths && data.paths.length > 0) {
            // Distance is returned in meters, convert to km via /1000 and round to 1 decimal
            const distanceInMeters = data.paths[0].distance;
            return Math.round((distanceInMeters / 1000) * 10) / 10;
        }
        return null;
    } catch (error) {
        console.error("Error calculating distance:", error);
        return null;
    }
}

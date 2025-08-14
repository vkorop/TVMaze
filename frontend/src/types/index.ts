// API Response types
export interface ApiResponse<T = unknown> {
    data: T;
    status: number;
    message?: string;
}

// Health check response
export interface HealthCheckResponse {
    status: string;
    timestamp: string;
    service: string;
}

// TV Show types (for future use)
export interface TVShow {
    id: number;
    name: string;
    type: string;
    language: string;
    genres: string[];
    status: string;
    runtime: number;
    averageRuntime: number;
    premiered: string;
    ended: string;
    officialSite: string;
    schedule: {
        time: string;
        days: string[];
    };
    rating: {
        average: number;
    };
    weight: number;
    network: {
        id: number;
        name: string;
        country: {
            name: string;
            code: string;
            timezone: string;
        };
    };
    webChannel: null | {
        id: number;
        name: string;
        country: {
            name: string;
            code: string;
            timezone: string;
        };
    };
    dvdCountry: null | {
        name: string;
        code: string;
        timezone: string;
    };
    externals: {
        tvrage: number;
        thetvdb: number;
        imdb: string;
    };
    image: {
        medium: string;
        original: string;
    };
    summary: string;
    updated: number;
    _links: {
        self: {
            href: string;
        };
        previousepisode: {
            href: string;
        };
    };
} 
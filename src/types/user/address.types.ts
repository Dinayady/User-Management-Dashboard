export type Address = {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: Coordinates;
    country: string;
};

export type Coordinates = {
    lat: number;
    lng: number;
}
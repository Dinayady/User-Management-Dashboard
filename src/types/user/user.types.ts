import { Address } from "./address.types";

export type User = {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    age: number;
    gender: GenderTypes;
    phone: string;
    email: string;
    image: string;
    weight: number;
    address: Address;
};

export type GenderTypes = 'male' | 'female';
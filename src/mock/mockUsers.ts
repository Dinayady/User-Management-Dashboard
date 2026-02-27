import { User } from "../types/user/user.types";

export const users: User[] = [
    {
        id: 1,
        firstName: 'John',
        lastName: 'Smith',
        maidenName: 'Michael',
        age: 32,
        gender: 'male',
        phone: '+1 (555) 123-4567',
        email: 'john.smith@example.com',
        image: 'https://randomuser.me/api/portraits/men/1.jpg',
        weight: 78.5,
        address: {
            address: '123 Main Street',
            city: 'New York',
            state: 'New York',
            stateCode: 'NY',
            postalCode: '10001',
            coordinates: {
                lat: 40.7128,
                lng: -74.0060
            },
            country: 'United States'
        }
    },
    {
        id: 2,
        firstName: 'Emma',
        lastName: 'Johnson',
        maidenName: 'Rose',
        age: 28,
        gender: 'female',
        phone: '+1 (555) 234-5678',
        email: 'emma.johnson@example.com',
        image: 'https://randomuser.me/api/portraits/women/2.jpg',
        weight: 62.3,
        address: {
            address: '456 Oak Avenue',
            city: 'Los Angeles',
            state: 'California',
            stateCode: 'CA',
            postalCode: '90001',
            coordinates: {
                lat: 34.0522,
                lng: -118.2437
            },
            country: 'United States'
        }
    },
    {
        id: 3,
        firstName: 'Michael',
        lastName: 'Williams',
        maidenName: 'David',
        age: 45,
        gender: 'male',
        phone: '+1 (555) 345-6789',
        email: 'michael.williams@example.com',
        image: 'https://randomuser.me/api/portraits/men/3.jpg',
        weight: 85.2,
        address: {
            address: '789 Pine Street',
            city: 'Chicago',
            state: 'Illinois',
            stateCode: 'IL',
            postalCode: '60601',
            coordinates: {
                lat: 41.8781,
                lng: -87.6298
            },
            country: 'United States'
        }
    },
    {
        id: 4,
        firstName: 'Sophia',
        lastName: 'Brown',
        maidenName: 'Marie',
        age: 24,
        gender: 'female',
        phone: '+1 (555) 456-7890',
        email: 'sophia.brown@example.com',
        image: 'https://randomuser.me/api/portraits/women/4.jpg',
        weight: 58.7,
        address: {
            address: '321 Elm Boulevard',
            city: 'Houston',
            state: 'Texas',
            stateCode: 'TX',
            postalCode: '77001',
            coordinates: {
                lat: 29.7604,
                lng: -95.3698
            },
            country: 'United States'
        }
    },
    {
        id: 5,
        firstName: 'James',
        lastName: 'Jones',
        maidenName: 'Robert',
        age: 37,
        gender: 'male',
        phone: '+1 (555) 567-8901',
        email: 'james.jones@example.com',
        image: 'https://randomuser.me/api/portraits/men/5.jpg',
        weight: 82.1,
        address: {
            address: '654 Maple Drive',
            city: 'Phoenix',
            state: 'Arizona',
            stateCode: 'AZ',
            postalCode: '85001',
            coordinates: {
                lat: 33.4484,
                lng: -112.0740
            },
            country: 'United States'
        }
    }
];
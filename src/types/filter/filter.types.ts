import { User } from "../user/user.types";

export type FilterType = 'select' | 'number' | 'phone' | 'email' | 'text';

export type UserFilterKey =
    | 'firstName'
    | 'lastName'
    | 'maidenName'
    | 'age'
    | 'gender'
    | 'phone'
    | 'email'
    | 'country'
    | 'city';

export type UserFilters = Partial<Record<UserFilterKey, string | number>>;

export type SortDirection = 'asc' | 'desc' | null;

export type SortConfig = {
    key: UserFilterKey | null;
    direction: SortDirection;
};
import { SortConfig } from "../../../types/filter/filter.types";
import { User } from "../../../types/user/user.types";

export const sortUsers = (
    users: User[],
    sortConfig: SortConfig
): User[] => {
    const { key, direction } = sortConfig;

    if (!key || !direction) return users;

    return [...users].sort((a, b) => {

        const getValue = (user: User) => {
            if (key === 'country') return user.address.country;
            if (key === 'city') return user.address.city;
            return user[key as keyof User];
        };

        const valueA = getValue(a);
        const valueB = getValue(b);

        if (typeof valueA === 'number' && typeof valueB === 'number') {
            return direction === 'asc'
                ? valueA - valueB
                : valueB - valueA;
        }

        return direction === 'asc'
            ? String(valueA).localeCompare(String(valueB))
            : String(valueB).localeCompare(String(valueA));
    });
};
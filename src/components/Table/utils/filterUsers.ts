import { User } from "../../../types/user/user.types";
import { UserFilters, UserFilterKey } from "../../../types/filter/filter.types";

import { normalizePhone } from "../../../utils/normalize/normalizePhone";

export const filterUsers = (
    users: User[],
    filters: UserFilters
): User[] => {
    return users.filter((user) => {
        return (Object.entries(filters) as [UserFilterKey, string | number][])
            .every(([key, filterValue]) => {
                if (!filterValue) return true;

                const searchValue = String(filterValue).toLowerCase();

                let userValue: string | number;

                if (key === 'country') {
                    userValue = user.address.country;
                } else if (key === 'city') {
                    userValue = user.address.city;
                } else {
                    userValue = user[key as keyof User] as string | number;
                }

                if (key === 'gender') {
                    return String(userValue).toLowerCase() === searchValue;
                }

                if (key === 'phone') {
                    const normalizedUserPhone = normalizePhone(String(userValue));
                    const normalizedSearchPhone = normalizePhone(searchValue);
                    return normalizedUserPhone.includes(normalizedSearchPhone);
                }

                return String(userValue).toLowerCase().includes(searchValue);
            });
    });
};
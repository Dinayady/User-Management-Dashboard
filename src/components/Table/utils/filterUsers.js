import { normalizePhone } from "../../../utils/normalize/normalizePhone";

export const filterUsers = (users, filters) => {
    return users.filter(user => {
        return Object.entries(filters).every(([key, filterValue]) => {
            if (!filterValue) return true;

            const searchValue = String(filterValue).toLowerCase();

            if (key === 'gender') {
                return user[key].toLowerCase() === searchValue;
            }

            if (key === 'phone') {
                const normalizedUserPhone = normalizePhone(String(user.phone));
                const normalizedSearchPhone = normalizePhone(searchValue);
                return normalizedUserPhone.includes(normalizedSearchPhone);
            }

            if (key === 'email') {
                return user.email.toLowerCase().includes(searchValue);
            }

            return String(user[key]).toLowerCase().includes(searchValue);
        });
    });
};
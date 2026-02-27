import { User } from "../../../../../types/user/user.types";
import { Column } from "../../../types/column.types";

import { GenderIcon } from "../common/icons/GenderIcon";

export const renderCellContent = (
    user: User,
    column: Column
): React.ReactNode => {

    const value = column.accessor(user);

    switch (column.type) {
        case 'gender':
            return (
                <GenderIcon gender={value as User['gender']} />
            );

        case 'phone': {
            const phone = String(value);
            const cleanPhone = phone.replace(/[^\d+]/g, '');
            return <a href={`tel:${cleanPhone}`}>{phone}</a>;
        }

        case 'age':
            return `${value} y.o.`;

        default:
            return String(value);
    }
};
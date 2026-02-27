import { GenderIcon } from "../common/icons/GenderIcon";

export const renderCellContent = (user, column) => {
    const value = user[column.key];

    switch (column.type) {
        case 'gender':
            return <GenderIcon gender={value} />;

        case 'phone':
            const cleanPhone = value?.replace(/[^\d+]/g, '');
            return <a href={`tel:${cleanPhone}`}>{value}</a>;

        case 'age':
            return `${value} y.o.`;

        default:
            return value;
    }
};
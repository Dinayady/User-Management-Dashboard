import { ChangeEvent, FC } from "react";

import { FilterType } from "../../../../../../types/filter/filter.types";

type FilterInputProps = {
    type?: FilterType;
    value?: string | number;
    onChange: (value: string | number) => void;
};

export const FilterInput: FC<FilterInputProps> = ({
    type,
    value,
    onChange
}) => {

    const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
        onChange(e.target.value);
    };

    const handleNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        onChange(val === '' ? '' : Number(val));
    };

    switch (type) {
        case 'select':
            return (
                <select
                    value={value || ''}
                    onChange={handleSelectChange}
                >
                    <option value="">all</option>
                    <option value="male">male</option>
                    <option value="female">female</option>
                </select>
            );

        case 'number':
            return (
                <input
                    type="number"
                    placeholder="Введите число..."
                    value={value || ''}
                    onChange={handleNumberChange}
                    min={0}
                />
            );

        case 'phone':
        case 'email':
        case 'text':
            return (
                <input
                    type="text"
                    placeholder="Поиск..."
                    value={value || ''}
                    onChange={handleTextChange}
                />
            );

        default:
            return null;
    }
};
import { useState } from "react";

export const useTableFilters = () => {
    const [filters, setFilters] = useState({});

    const setFilter = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return { filters, setFilter };
};
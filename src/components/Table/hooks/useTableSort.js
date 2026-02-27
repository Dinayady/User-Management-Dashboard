import { useState } from "react";

export const useTableSort = () => {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

    const toggleSort = (key) => {
        setSortConfig(prev => {
            if (prev.key === key) {
                if (prev.direction === 'asc') return { key, direction: 'desc' };
                if (prev.direction === 'desc') return { key: null, direction: null };
            }
            return { key, direction: 'asc' };
        });
    };

    return { sortConfig, toggleSort };
};
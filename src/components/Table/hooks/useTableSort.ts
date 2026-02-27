import { useState } from "react";

import {
    SortConfig,
    UserFilterKey
} from "../../../types/filter/filter.types";

export const useTableSort = () => {
    const [sortConfig, setSortConfig] = useState<SortConfig>({
        key: null,
        direction: null,
    });

    const toggleSort = (key: UserFilterKey) => {
        setSortConfig((prev) => {
            if (prev.key === key) {
                if (prev.direction === 'asc') {
                    return { key, direction: 'desc' };
                }
                if (prev.direction === 'desc') {
                    return { key: null, direction: null };
                }
            }

            return { key, direction: 'asc' };
        });
    };

    return { sortConfig, toggleSort };
};
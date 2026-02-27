import { useState } from "react";

import { UserFilters, UserFilterKey } from "../../../types/filter/filter.types";

export const useTableFilters = () => {
    const [filters, setFilters] = useState<UserFilters>({});

    const setFilter = (key: UserFilterKey, value: string | number) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    return { filters, setFilter };
};
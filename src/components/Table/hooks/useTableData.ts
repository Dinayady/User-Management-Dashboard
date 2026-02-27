import { useMemo } from "react";

import { User } from "../../../types/user/user.types";

import { sortUsers } from "../utils/sortUsers";
import { filterUsers } from "../utils/filterUsers";

import { useTableFilters } from "./useTableFilters";
import { useTableSort } from "./useTableSort";

export const useTableData = (users: User[]) => {
    const { filters, setFilter } = useTableFilters();
    const { sortConfig, toggleSort } = useTableSort();

    const filtered = useMemo(
        () => filterUsers(users, filters),
        [users, filters]
    );

    const sorted = useMemo(
        () => sortUsers(filtered, sortConfig),
        [filtered, sortConfig]
    );

    return {
        data: sorted,
        filters,
        setFilter,
        sortConfig,
        toggleSort,
    };
};
import { useMemo } from "react";
import { useTableFilters } from "./useTableFilters";
import { useTableSort } from "./useTableSort";
import { filterUsers } from "../utils/filterUsers";
import { sortUsers } from "../utils/sortUsers";

export const useTableData = (users) => {
    const { filters, setFilter } = useTableFilters();
    const { sortConfig, toggleSort } = useTableSort();

    const filtered = useMemo(() => filterUsers(users, filters), [users, filters]);
    const sorted = useMemo(() => sortUsers(filtered, sortConfig), [filtered, sortConfig]);

    return {
        data: sorted,
        filters,
        setFilter,
        sortConfig,
        toggleSort,
    };
};
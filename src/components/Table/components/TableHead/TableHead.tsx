import { FC } from 'react';

import { Column } from '../../types/column.types';
import { SortConfig, UserFilterKey, UserFilters } from '@/types/filter/filter.types';

import { FilterInput } from './components/FilterInput/FilterInput'

type TableHeadProps = {
    columns: Column[];
    filters: UserFilters;
    onFilterChange: (key: UserFilterKey, value: string | number) => void;
    sortConfig: SortConfig;
    onSort: (key: UserFilterKey) => void;
    onResize: (index: number, e: React.MouseEvent) => void;
};

export const TableHead: FC<TableHeadProps> = ({
    columns,
    filters,
    onFilterChange,
    sortConfig,
    onSort,
    onResize
}) => {
    const getSortIcon = (columnKey: UserFilterKey): string => {
        if (sortConfig.key !== columnKey) {
            return '↕️';
        }

        switch (sortConfig.direction) {
            case 'asc':
                return '↑';
            case 'desc':
                return '↓';
            default:
                return '↕️';
        }
    };

    return (
        <thead>
            <tr>
                {columns.map((col, index) => (
                    <th
                        key={col.key}>
                        <div
                            className={col.sortable ? "table-sortable" : undefined}
                            onClick={() => col.sortable && onSort(col.key)}
                        >
                            <span>{col.title}</span>

                            {col.sortable && (
                                <span style={{ fontSize: '12px' }}>
                                    {getSortIcon(col.key)}
                                </span>
                            )}
                        </div>

                        {col.filterable && (
                            <FilterInput
                                type={col.filterType}
                                value={filters[col.key]}
                                onChange={(value) =>
                                    onFilterChange(col.key, value)
                                }
                            />
                        )}

                        <div
                            onMouseDown={(e) => onResize(index, e)}
                            className="column-resizer"
                        />
                    </th>
                ))}
            </tr>
        </thead>
    );
}
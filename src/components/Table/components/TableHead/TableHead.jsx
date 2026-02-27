import { FilterInput } from './components/FilterInput/FilterInput'

export const TableHead = ({ columns, filters, onFilterChange, sortConfig, onSort }) => {

    const getSortIcon = (columnKey) => {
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
                {
                    columns.map((col, index) => (
                        <th key={index}>
                            <div
                                style={{
                                    cursor: col.sortable ? 'pointer' : 'default',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}
                                onClick={() => col.sortable && onSort(col.key)}
                            >
                                <span>
                                    {col.title}
                                </span>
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
                                    onChange={(value) => onFilterChange(col.key, value)}
                                />
                            )}
                        </th>
                    ))
                }
            </tr>
        </thead>
    )
}
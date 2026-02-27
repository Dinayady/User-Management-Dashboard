import { TableHead } from './components/TableHead/TableHead';
import { TableRow } from './components/TableRow/TableRow';

import { users } from '../../mock/mockUsers';
import { useTableData } from './hooks/useTableData';
import { columns } from './table.config';

export const Table = () => {
    const {
        data,
        filters,
        setFilter,
        sortConfig,
        toggleSort
    } = useTableData(users);

    return (
        <table>
            <colgroup>
                {columns.map((col, index) => (
                    <col key={index} />
                ))}
            </colgroup>
            <TableHead
                columns={columns}
                filters={filters}
                onFilterChange={setFilter}
                sortConfig={sortConfig}
                onSort={toggleSort}
            />
            <tbody>
                {data.map(user => (
                    <TableRow
                        key={user.id}
                        user={user}
                        columns={columns}
                    />
                ))}
            </tbody>
        </table>
    );
};
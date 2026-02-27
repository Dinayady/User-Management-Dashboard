import { useTableData } from './hooks/useTableData';

import { columns } from './table.config';

import { users } from '../../mock/mockUsers';
import { User } from '../../types/user/user.types';

import { TableHead } from './components/TableHead/TableHead';
import { TableRow } from './components/TableRow/TableRow';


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
                {data.map((user: User) => (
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
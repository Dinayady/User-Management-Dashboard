
import { useTableData } from './hooks/useTableData';

import { users } from '@/mock/mockUsers';
import { User } from '@/types/user/user.types';

import { columns } from './table.config';

import { TableHead } from './components/TableHead/TableHead';
import { TableRow } from './components/TableRow/TableRow';
import { useResizableColumns } from './hooks/useResizableColumns';


export const Table = () => {
    const {
        data,
        filters,
        setFilter,
        sortConfig,
        toggleSort
    } = useTableData(users);

    const {
        columnWidths,
        startResize
    } = useResizableColumns(columns.length);

    return (
        <div
            style={{
                width: '100%',
                maxWidth: '1400px',
                margin: '0 auto'
            }}
        >
            <table
                style={{
                    width: '100%',
                    tableLayout: 'fixed',
                    borderCollapse: 'collapse'
                }}
            >
                <colgroup>
                    {columns.map((_, index) => (
                        <col
                            key={index}
                            style={{ width: columnWidths[index] }}
                        />
                    ))}
                </colgroup>

                <TableHead
                    columns={columns}
                    filters={filters}
                    onFilterChange={setFilter}
                    sortConfig={sortConfig}
                    onSort={toggleSort}
                    onResize={startResize}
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
        </div>
    );
};
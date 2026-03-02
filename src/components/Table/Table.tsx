import { useState } from 'react';

import { useResizableColumns } from './hooks/useResizableColumns';
import { useTableData } from './hooks/useTableData';

import { users } from '@/mock/mockUsers';
import { User } from '@/types/user/user.types';

import { columns } from './table.config';

import { TableHead } from './components/TableHead/TableHead';
import { TableRow } from './components/TableRow/TableRow';
import { UserModal } from '../UserModal/UserModal';

const PAGE_SIZE = 15;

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

    const [currentPage, setCurrentPage] = useState(1);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const totalPages = Math.ceil(data.length / PAGE_SIZE);

    const paginatedData = data.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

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
                    {paginatedData.map((user: User) => (
                        <TableRow
                            key={user.id}
                            user={user}
                            columns={columns}
                            onClick={() => setSelectedUser(user)}
                        />
                    ))}
                </tbody>
            </table>

            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                >
                    Назад
                </button>

                <span>
                    Страница {currentPage} из {totalPages}
                </span>

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                >
                    Вперёд
                </button>
            </div>

            {selectedUser && (
                <UserModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                />
            )}
        </div>
    );
};
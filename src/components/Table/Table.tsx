import { useState } from 'react';

import { useUsers } from '@/context/UsersProvider';

import { useResizableColumns } from './hooks/useResizableColumns';
import { useTableData } from './hooks/useTableData';

import { User } from '@/types/user/user.types';

import { columns } from './table.config';

import { TableHead } from './components/TableHead/TableHead';
import { TableRow } from './components/TableRow/TableRow';
import { UserModal } from '../UserModal/UserModal';

const PAGE_SIZE = 8;

export const Table = () => {
    const { users, loading, error } = useUsers();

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

    if (loading) return <div>Загрузка...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="table-wrapper">
            <div className="pagination">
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

            <table className="table">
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

            {selectedUser && (
                <UserModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                />
            )}
        </div>
    );
};
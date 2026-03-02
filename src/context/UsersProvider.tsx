import {
    createContext,
    useEffect,
    useState,
    ReactNode,
    useContext
} from 'react';

import { usersApi } from '@/api/users/users.api';

import { User } from "@/types/user/user.types";
import { UsersContextType } from "@/types/context/users.context.type";

const UsersContext = createContext<UsersContextType | null>(null);

export const UsersProvider = ({ children }: { children: ReactNode }) => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await usersApi.getUsers();

            setUsers(data);
        } catch (error) {
            setError('Не удалось загрузить пользователей');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const value: UsersContextType = {
        users,
        loading,
        error,
        refetch: fetchUsers,
    }

    return (
        <UsersContext.Provider value={value}>
            {children}
        </UsersContext.Provider>
    );
};

export const useUsers = () => {
    const context = useContext(UsersContext);

    if (!context) {
        throw new Error('useUsers must be used within UsersProvider');
    }

    return context;
};

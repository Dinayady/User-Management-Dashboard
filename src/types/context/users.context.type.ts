import { User } from "../user/user.types";

export type UsersContextType = {
    users: User[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}
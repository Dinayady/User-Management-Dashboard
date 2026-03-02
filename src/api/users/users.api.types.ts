import { User } from "@/types/user/user.types";

export type GetUsersResponse = {
    users: User[];
    total: number;
    skip: number;
    limit: number;
}
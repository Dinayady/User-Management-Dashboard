import { BASE_URL } from "@/config/api.config";

import { User } from "@/types/user/user.types";
import { GetUsersResponse } from "./users.api.types";

export const usersApi = {
    async getUsers(limit = 100): Promise<User[]> {
        const response = await fetch(`${BASE_URL}/users?limit=${limit}`);

        if (!response.ok) {
            throw new Error('Ошибка загрузки пользователей');
        }

        const data: GetUsersResponse = await response.json();
        return data.users;
    }
};
import { FilterType, UserFilterKey } from "../../../types/filter/filter.types";
import { User } from "../../../types/user/user.types";

export type ColumnType =
    | 'text'
    | 'gender'
    | 'phone'
    | 'age'
    | 'email';

export type Column<K extends UserFilterKey = UserFilterKey> = {
    key: K;
    title: string;
    type: ColumnType;
    accessor: (user: User) => string | number;
    filterType?: FilterType;
    filterable?: boolean;
    sortable?: boolean;
};
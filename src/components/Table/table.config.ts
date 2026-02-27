import { Column } from "./types/column.types";

export const columns: Column[] = [
    {
        key: 'firstName',
        title: 'last name',
        type: 'text',
        accessor: (user) => user.firstName,
        filterType: 'text',
        filterable: true,
        sortable: true
    },
    {
        key: 'lastName',
        title: 'first name',
        type: 'text',
        accessor: (user) => user.lastName,
        filterType: 'text',
        filterable: true,
        sortable: true
    },
    {
        key: 'maidenName',
        title: 'middle name',
        type: 'text',
        accessor: (user) => user.maidenName,
        filterType: 'text',
        filterable: true,
        sortable: true
    },
    {
        key: 'age',
        title: 'age',
        type: 'age',
        accessor: (user) => user.age,
        filterType: 'number',
        filterable: true,
        sortable: true
    },
    {
        key: 'gender',
        title: 'gender',
        type: 'gender',
        accessor: (user) => user.gender,
        filterType: 'select',
        filterable: true,
    },
    {
        key: 'phone',
        title: 'phone number',
        type: 'phone',
        accessor: (user) => user.phone,
        filterType: 'phone',
        filterable: true,
        sortable: true
    },
    {
        key: 'email',
        title: 'email',
        type: 'email',
        accessor: (user) => user.email,
        filterType: 'email',
        filterable: true,
        sortable: true
    },
    {
        key: 'country',
        title: 'country',
        type: 'text',
        accessor: (user) => user.address.country,
        filterType: 'text',
        filterable: true,
        sortable: true
    },
    {
        key: 'city',
        title: 'city',
        type: 'text',
        accessor: (user) => user.address.city,
        filterType: 'text',
        filterable: true,
        sortable: true
    },
];
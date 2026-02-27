import { TableHead } from './components/TableHead/TableHead';
import { TableRow } from './components/TableRow/TableRow';

export const Table = () => {
    const columns = [
        { key: 'firstName', title: 'фамилия', type: 'firstName' },
        { key: 'lastName', title: 'имя', type: 'lastName' },
        { key: 'maidenName', title: 'отчество', type: 'maidenName' },
        { key: 'age', title: 'возраст', type: 'age' },
        { key: 'gender', title: 'пол', type: 'gender' },
        { key: 'phone', title: 'номер телефона', type: 'phone' }
    ];

    const users = [
        {
            id: 1,
            firstName: 'Иванов',
            lastName: 'Иван',
            maidenName: 'Иванович',
            age: 28,
            gender: 'Мужской',
            phone: '+7 (999) 123-45-67'
        },
        {
            id: 2,
            firstName: 'Петрова',
            lastName: 'Анна',
            maidenName: 'Сергеевна',
            age: 34,
            gender: 'Женский',
            phone: '+7 (999) 234-56-78'
        },
        {
            id: 3,
            firstName: 'Смирнов',
            lastName: 'Алексей',
            maidenName: 'Петрович',
            age: 22,
            gender: 'Мужской',
            phone: '+7 (999) 345-67-89'
        },
        {
            id: 4,
            firstName: 'Козлова',
            lastName: 'Елена',
            maidenName: 'Дмитриевна',
            age: 41,
            gender: 'Женский',
            phone: '+7 (999) 456-78-90'
        },
        {
            id: 5,
            firstName: 'Морозов',
            lastName: 'Денис',
            maidenName: 'Викторович',
            age: 19,
            gender: 'Мужской',
            phone: '+7 (999) 567-89-01'
        }
    ];

    return (
        <table>
            <colgroup>
                {columns.map((col, index) => (
                    <col key={index} />
                ))}
            </colgroup>
            <TableHead columns={columns} />
            <tbody>
                {users.map(user => (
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
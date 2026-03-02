import { CSSProperties, FC } from "react";

import { User } from "@/types/user/user.types";

type UserModalProps = {
    user: User;
    onClose: () => void;
};

export const UserModal: FC<UserModalProps> = ({
    user,
    onClose
}) => {
    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>
                <button onClick={onClose}>✕</button>

                <h2>Информация о пользователе</h2>

                <img
                    src={user.image}
                    alt="avatar"
                    style={{ width: 120, borderRadius: '50%' }}
                />

                <p><strong>ФИО:</strong> {user.lastName} {user.firstName} {user.maidenName}</p>
                <p><strong>Возраст:</strong> {user.age}</p>
                <p><strong>Рост:</strong> {user.height} см</p>
                <p><strong>Вес:</strong> {user.weight} кг</p>

                <h3>Адрес</h3>
                <p>{user.address.country}</p>
                <p>{user.address.city}</p>
                <p>{user.address.state}</p>
                <p>{user.address.address}</p>
                <p>{user.address.postalCode}</p>

                <h3>Контакты</h3>
                <p><strong>Телефон:</strong> {user.phone}</p>
                <p><strong>Email:</strong> {user.email}</p>
            </div>
        </div>
    )
};

const overlayStyle: CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
};

const modalStyle: CSSProperties = {
    background: '#fff',
    padding: 24,
    borderRadius: 8,
    width: 400,
    maxHeight: '80vh',
    overflowY: 'auto'
};

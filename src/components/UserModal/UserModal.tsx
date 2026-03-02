import { FC } from "react";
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
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="modal-close"
                    onClick={onClose}
                >
                    ✕
                </button>

                <div className="modal-header">
                    <img
                        src={user.image}
                        alt={`${user.firstName} avatar`}
                        className="modal-avatar"
                    />

                    <div>
                        <h2 className="modal-title">
                            {user.firstName} {user.lastName}
                        </h2>
                        <p className="modal-subtitle">
                            {user.email}
                        </p>
                    </div>
                </div>

                <div className="modal-section">
                    <h3>Profile</h3>
                    <div className="modal-grid">
                        <div><span>Age</span><strong>{user.age}</strong></div>
                        <div><span>Height</span><strong>{user.height} cm</strong></div>
                        <div><span>Weight</span><strong>{user.weight} kg</strong></div>
                        <div><span>Phone</span><strong>{user.phone}</strong></div>
                    </div>
                </div>

                <div className="modal-section">
                    <h3>Address</h3>
                    <div className="modal-grid">
                        <div><span>Country</span><strong>{user.address.country}</strong></div>
                        <div><span>City</span><strong>{user.address.city}</strong></div>
                        <div><span>State</span><strong>{user.address.state}</strong></div>
                        <div><span>Postal Code</span><strong>{user.address.postalCode}</strong></div>
                    </div>
                    <div className="modal-address">
                        {user.address.address}
                    </div>
                </div>
            </div>
        </div>
    );
};
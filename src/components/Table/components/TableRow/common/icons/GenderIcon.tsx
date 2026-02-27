import { FC } from "react";
import { GenderTypes } from "../../../../../../types/user/user.types";

type GenderIconProps = {
    gender: GenderTypes;
}

export const GenderIcon: FC<GenderIconProps> = ({ gender }) => {
    const icons = {
        'female': '♀️',
        'male': '♂️'
    };

    return (
        <span>
            {icons[gender]}
        </span>
    );
};
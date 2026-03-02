import { FC } from "react";

type HeaderProps = {
    title: string;
};

export const Header: FC<HeaderProps> = ({ title }) => {
    return (
        <h1 className="page-title">
            {title}
        </h1>
    );
};
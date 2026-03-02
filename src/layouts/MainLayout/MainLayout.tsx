import { ReactNode, CSSProperties } from "react";

type MainLayoutProps = {
    children: ReactNode;
};

export const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div >
            <div className="container">
                {children}
            </div>
        </div>
    );
};
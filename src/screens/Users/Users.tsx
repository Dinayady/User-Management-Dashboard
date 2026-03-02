import { Header } from "@/components/Header/Header"
import { Table } from "@/components/Table/Table"
import { MainLayout } from "@/layouts/MainLayout/MainLayout"

export const Users = () => {
    return (
        <MainLayout>
            <Header title="Users Table" />
            <Table />
        </MainLayout>
    )
}

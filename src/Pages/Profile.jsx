import { Card, Descriptions } from "antd";
import useAuth from "../Store/useAuth";

export default function Profile(){
    const {user} = useAuth()

    return (
        <Card title="Profile">
            <Descriptions bordered>
                <Descriptions.Item label="Email">{user?.email || "N/A"}</Descriptions.Item>
                <Descriptions.Item label="Role">Admin</Descriptions.Item>
            </Descriptions>
        </Card>
    )
}
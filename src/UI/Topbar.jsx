import { Layout, Input, Avatar, Badge, Dropdown, Switch } from "antd";
import { SearchOutlined, BellOutlined, UserOutlined } from "@ant-design/icons";
import useTheme from "../Store/useTheme";
import useAuth from "../Store/useAuth";

const {Header} = Layout

export default function Topbar(){
    const {toggleTheme, isDark} = useTheme()
    const {logout} = useAuth()

    const menu = [{key: 'logout', label: 'Logout',  onClick: logout}]

    return (
        <Header style={{background: 'var(--header-bg)', padding: '0 16px', display: "flex", justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
                <Input prefix={<SearchOutlined/>} placeholder="Search...." style={{width: 320}}/>
            </div>

            <div style={{display: "flex", gap: 12, alignItems: 'center'}}>
                <Switch checked={isDark} onChange={toggleTheme}/>
                <Badge count={3}><BellOutlined style={{fontSize: 18}}/></Badge>
                <Dropdown menu={{items: menu}}>
                    <Avatar icon={<UserOutlined/>}/>
                </Dropdown>
            </div>
        </Header>
    )
}
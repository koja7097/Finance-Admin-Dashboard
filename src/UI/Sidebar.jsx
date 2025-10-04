import { Layout, Menu  } from "antd";
import { BarChartOutlined, DashboardOutlined, SettingOutlined,
 TeamOutlined, UserOutlined, MailOutlined, DollarOutlined, FileTextOutlined, NotificationOutlined } from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const {Sider} = Layout

export default function Sidebar({ collapsed, setCollapsed}) {
    const navigate = useNavigate()
    const loc = useLocation()

    return(
        <Sider breakpoint="lg" collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}
        collapsedWidth="64" width={240} onBreakpoint={(broken) => setCollapsed(broken)}
         style={{
            background: 'linear-gradient(180deg, #0e2a47, #12335a',
            position: 'fixed', left: 0, top: 0, bottom: 0, height: '100vh',
        }}>
            <div style={{height: 64, color: 'white', display: 'flex', alignItems: 'center',
                padding: '0 3px', fontWeight: 400
            }}>Admin Dashboard</div>
            <Menu theme="dark" mode="inline" selectedKeys={[loc.pathname === '/' ? '/' : loc.pathname]}
            onClick={({key})=> navigate(key)} items={[
            {key: '/', icon: <DashboardOutlined/>, label: 'Overview'},
            {key: '/users', icon: <TeamOutlined/>, label: 'Users'},
             {key: '/analytics', icon: <BarChartOutlined/>, label: 'Analytics'},
            {key: '/settings', icon: <SettingOutlined/>, label: 'Settings'},
            {key: '/notification', icon: <NotificationOutlined/>, label: 'Notifications'},
            {key: '/profile', icon: <UserOutlined/>, label: 'Profile'},
            {key: '/message', icon: <MailOutlined/>, label: 'Message'},
            {key: '/transactions', icon: <DollarOutlined/>, label: 'Transactions'},
            {key: '/reports', icon: <FileTextOutlined/>, label: 'Reports'},
            ]}/>
        </Sider>
    )
}
import { useState } from "react";
import { Layout } from "antd";
import Sidebar from "../UI/Sidebar";
import Topbar from "../UI/Topbar";
import Footer from "../Footer";
import { Outlet } from "react-router-dom";


const {Content} = Layout

export default function DashboardLayout() {
    const [collapsed, setCollapsed] = useState(false)
    return (
        <Layout style={{minHeight: '100vh'}}>
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed}/>
            <Layout style={{marginLeft: collapsed ? 64 : 240, transition: 'all 0.2s'}}>
                <Topbar/>
                <Content style={{margin: 16}}>
                    <Outlet/>
                </Content>
                    <Footer/>
            </Layout>
        </Layout>
    )
}
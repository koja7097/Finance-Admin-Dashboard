import { Card, Switch } from "antd";
import useTheme from "../Store/useTheme";
import useAuth from "../Store/useAuth";

export default function Settings() {
    const {isDark, toggleTheme} = useTheme()
    const {user} = useAuth()
    return(
        <Card title="Settings">

        <div style={{marginBottom: 16}}>
            <strong>User Info</strong> <br/>
            Email: {user?.email || "Not available"}
        </div>

            <div style={{display: "flex", alignItems: 'center', gap: 12}}>
                <div>Dark Theme</div>
                <Switch checked={isDark} onChange={toggleTheme}/>
            </div>
        </Card>
    )
} 
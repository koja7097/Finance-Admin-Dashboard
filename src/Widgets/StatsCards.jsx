import { Card } from "antd";
import Lottie from "lottie-react";

export default function StatsCards ({title, value, subtitle, emoji, isLottie = false}) {
return (
    <Card hoverable>
        <div style={{display: 'flex', justifyContent: "space-between", alignItems: "center"}}>
            <div>
                <div style={{fontSize: 12, color: "var(--muted)"}}>{title}</div>
                   <div style={{fontSize: 20, fontWeight: 700}}>{value}</div>
                      <div style={{fontSize: 12, color: "var(--muted)"}}>{subtitle}</div>
            </div>
            <div style={{width: 50, height: 50}}>
                {isLottie ? (
                    <Lottie animationData={emoji} loop={true}/>
                ) : (
                    <span style={{fontSize: "2rem"}}>{emoji}</span>
                )}
                </div>
        </div>
    </Card>
)
}
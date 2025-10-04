import { Progress } from "antd";

export default function GoalsProgress() {
    return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <div>Monthly Sales Target <Progress percent={75}/></div>
                 <div>Customer Satisfaction<Progress percent={90} strokeColor="green"/></div>
                      <div>Featured Delivery <Progress percent={50} strokeColor="orange"/></div>
        </div>
    )
}
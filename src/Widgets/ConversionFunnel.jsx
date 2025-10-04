import { Progress } from "antd";

export default function ConversionFunnel(){
    return (
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <div>Visitors <Progress percent={100} showInfo={false}/></div>
            <div>Signups <Progress percent={70} showInfo={false} strokeColor="orange"/></div>
            <div>Customers <Progress percent={30} showInfo={false} strokeColor="green" /></div>
        </div>
    )
}
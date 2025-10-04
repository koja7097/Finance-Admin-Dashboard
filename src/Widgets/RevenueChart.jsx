import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import dayjs from "dayjs";

const data = Array.from({length: 12}).map((_, i)=> ({month: dayjs().subtract(11-i, 'month')
    .format('MMM'), revenue: Math.round(7000 + Math.random()*9000),
    users: Math.round(2000 + Math.random()*2000)
}))

export default function RevenueChart() {
    return (
        <div style={{width: "100%", height: 300}}>
            <ResponsiveContainer>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="month"/>
                    <YAxis/>
                    <Tooltip/>
                    <Line type="monotone" dataKey="revenue" stroke="#4e79a7" dot={false}/>
                     <Line type="monotone" dataKey="users" stroke="#f28e2b" dot={false}/>
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}
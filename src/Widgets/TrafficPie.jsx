import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const data = [{name: 'Direct', value: 400}, {name: 'Referral', value: 300}, {name: 'Social', value: 300},
    {name: 'Organic', value: 200}
]
const COLORS = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2']

export default function TrafficPie() {
    return (
        <div style={{width: '100%', height: 300}}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius={70} label>
                        {data.map((entry, idx)=> <Cell key={idx} fill={COLORS[idx % COLORS.length]}/>)}
                    </Pie>
                    <Legend/>
                    <Tooltip/>
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}
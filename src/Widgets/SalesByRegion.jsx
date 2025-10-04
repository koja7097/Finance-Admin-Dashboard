import { X } from "@mui/icons-material";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const data = [
    {region: "USA", sales: 1000000},
      {region: "Europe", sales: 700000},
        {region: "Asia", sales: 562000},
          {region: "Africa", sales: 200000},
]

export default function SalesByRegion(){
    return (
        <div style={{width: '100%', height: 250}}>
            <ResponsiveContainer>
                <BarChart data={data}>
                    <XAxis dataKey="region"/>
                    <YAxis/>
                    <Tooltip/>
                    <Bar dataKey="sales" fill="#4e79a7" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
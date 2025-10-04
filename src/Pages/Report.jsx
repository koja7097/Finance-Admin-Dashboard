import { useState } from "react";
import { Button, DatePicker, Select,Row, Col, Card } from "antd";
import { DownloadOutlined, FileSearchOutlined } from "@ant-design/icons";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const {RangePicker} = DatePicker;
const {Option} = Select;

export default function Report() {
    //Sample Transaction
    const transactions = [
            {id: 1, user: "John Willie", amount: 400, date: "2025-09-01", status: "Completed", method: "Card"},
         {id: 2, user: "Alice Brown", amount: 350, date: "2025-09-03", status: "Pending", method: "Paypal"},
         {id: 3, user: "Grace Paul", amount: 500, date: "2025-09-06", status: "Completed", method: "Bank"},
         {id: 4, user: "Uche Saviour", amount: 200, date: "2025-09-10", status: "Failed", method: "Bank"},
         {id: 5, user: "Peters Elu", amount: 1000, date: "2025-08-05", status: "Completed", method: "Bank"},
         {id: 6, user: "Beatriz Canula", amount: 500, date: "2025-08-11", status: "Completed", method: "Paypal"},
        {id: 7, user: "Micheal Johnson", amount: 350, date: "2025-08-14", status: "Completed", method: "Card"},
        {id: 8, user: "Mike Timothy", amount: 1500, date: "2025-07-02", status: "Failed", method: "Card"},
    ];
    const [filtered, setFiltered] = useState(transactions);

    //Status filter
    const handleStatus = (value) => {
        if(value === "All") setFiltered(transactions);
        else setFiltered(transactions.filter((t)=> t.status === value));
    };

    // Export Excel
    const exportExcel = () => {
          const worksheet = XLSX.utils.json_to_sheet(filtered);
          const workbook = XLSX.utils.book_new();
         XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
        XLSX.writeFile(workbook, "Report.xlsx");
    }

    //Export PDF
    const exportPDF = () => {
              const doc = new jsPDF();
                doc.text("Transaction Report", 14, 16);
                doc.autoTable({
                    head: [["ID", "User", "Amount", "Date", "Status"]],
                    body: filtered.map((t) => [t.id, t.user, `$${t.amount}`, t.date, t.status]),
                });
                doc.save("report.pdf");
    };

    // Chart  data
    const revenueTrend = filtered.map((t)=> ({date: t.date, revenue: t.amount}));
    const statusBreakDown = [
         {name: "Completed", value: filtered.filter((t)=> t.status === "Completed").length},
         {name: "Pending", value: filtered.filter((t)=> t.status === "Pending").length},
        {name: "Failed", value: filtered.filter((t)=> t.status === "Failed").length},
    ];
     const paymentMethods = [
        {name: "Card", value: filtered.filter((t) => t.method === "Card").length},
         {name: "Paypal", value: filtered.filter((t) => t.method === "Paypal").length},
          {name: "Bank", value: filtered.filter((t) => t.method === "Bank").length},
    ];
     const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

     return (
        <div style={{padding: 20}}>
            <h2>Reports</h2>
            {/* filter + generate Btn */}
            <Row gutter={16} style={{marginBottom: 20}}>
                <Col>
                <Select defaultValue="All" onChange={handleStatus}>
                    <Option value="Completed">Completed</Option>
                       <Option value="Pending">Pending</Option>
                        <Option value="Failed">Failed</Option>
                </Select>
                </Col>
                <Col><RangePicker/></Col>
                
                <Col>
                <Button icon={<FileSearchOutlined/>} type="primary">Generate Report</Button>
                </Col>
                <Col>
                <Button icon={<DownloadOutlined/>} onClick={exportExcel}>Export Excel</Button>
                </Col>
                 <Col>
                <Button icon={<DownloadOutlined/>} onClick={exportPDF}>Export PDF</Button>
                </Col>
            </Row>
         {/* chart */}

         <Row gutter={16}>
            <Col span={12}>
            <Card title="Revenue Trend">
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueTrend}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="date"/>
                        <YAxis/>
                        <Tooltip/>
                        <Legend/>
                        <Line type="monotone" dataKey="revenue" stroke="#8884d8"/>
                    </LineChart>
                </ResponsiveContainer>
            </Card>
            </Col>

            <Col span={12}>
            <Card title="Status Breakdown">
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={statusBreakDown}>
                        <CartesianGrid strokeDasharray="3 3"/>
                        <XAxis dataKey="name"/>
                        <YAxis/>
                        <Tooltip/>
                        <Legend/>
                        <Bar dataKey="value" fill="#82ca9d"/>
                    </BarChart>
                </ResponsiveContainer>
            </Card>
            </Col>
         </Row>

         <Row gutter={16} style={{marginTop: 20}}>
            <Col span={24}>
            <Card title="Payment Methods">
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie data={paymentMethods} cx="50%" cy="60%" outerRadius={50} fill="#8884d8" dataKey="value" label>
                            {paymentMethods.map((entry, index)=> (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>
                            ))}
                        </Pie>
                        <Tooltip/>
                        <Legend/>
                    </PieChart>
                </ResponsiveContainer>
            </Card>
            </Col>
         </Row>

        </div>
     )
}
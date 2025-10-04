import { useState } from "react";
import { Table, Card, Button, DatePicker, Select, Input, Row, Col, Statistic } from "antd";
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";
import { DownloadOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const {RangePicker} = DatePicker;
const {Option} = Select;

export default function Transaction() {
    //sample data
    const [data, ] = useState([
        {id: 1, user: "John Willie", amount: 400, date: "2025-09-01", status: "Completed", method: "Card"},
         {id: 2, user: "Alice Brown", amount: 350, date: "2025-09-03", status: "Pending", method: "Paypal"},
         {id: 3, user: "Grace Paul", amount: 500, date: "2025-09-06", status: "Completed", method: "Bank"},
         {id: 4, user: "Uche Saviour", amount: 200, date: "2025-09-10", status: "Failed", method: "Bank"},
         {id: 5, user: "Peters Elu", amount: 1000, date: "2025-08-05", status: "Completed", method: "Bank"},
         {id: 6, user: "Beatriz Canula", amount: 500, date: "2025-08-11", status: "Completed", method: "Paypal"},
        {id: 7, user: "Micheal Johnson", amount: 350, date: "2025-08-14", status: "Completed", method: "Card"},
        {id: 8, user: "Mike Timothy", amount: 1500, date: "2025-07-02", status: "Failed", method: "Card"},
        
    ]);

    const [filteredData, setFilteredData] = useState(data);
    const [search, setSearch] = useState('');
   
    //Handle search
    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();
        setSearch(value);
        setFilteredData(data.filter((item)=>
            item.user.toLowerCase().includes(value) || item.id.toString().includes(value)
        ));
    };
    //Handle Status filter
    const handleStatus = (value) => {
      if(value === "All") {
        setFilteredData(data);
      } else {
        setFilteredData(data.filter((item)=> item.status === value));
      }
    };

    //Export CSV/Excel
    const exportExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(filteredData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Transaction");
        XLSX.writeFile(workbook, "transaction.xlsx");
    };

    //Export PDF
    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text("Transaction Report", 14, 16);
        doc.autoTable({
            head: [["ID", "User", "Amount", "Date", "Status"]],
            body: filteredData.map(item => [item.user, `$${item.amount}`, item.date, item.status]),
        });
        doc.save("transaction.pdf");
    };

    //Table Columns
    const columns = [
        {title: "ID", dataIndex: "id", sorter: (a, b) => a.id - b.id},
          {title: "User", dataIndex: "user", sorter: (a, b) => a.user.localeCompare(b.user)},
            {title: "Amount", dataIndex: "amount", sorter: (a, b) => a.amount - b.amount, render: (val) => `$${val}`},
              {title: "Date", dataIndex: "date"},
        {
            title: "Status",
            dataIndex: "status",
            render: (status) => {
                const color = status === "Completed" ? "green" : status === "Pending" ? "orange" : "red";
                return <span style={{color, fontWeight: "bold"}}>{status}</span>;
            }
        },

    ];

    //Summary stats
    const totalRevenue = data.filter(d => d.status === "Completed").reduce((sum, d) => sum + d.amount, 0);
    const pending = data.filter(d => d.status === "Pending").length;
    const refunds = data.filter(d => d.status === "Failed").length;

    //Chart data
    const revenueTrend = [
        {date: "2025-09-01", revenue: 400},
           {date: "2025-09-03", revenue: 350},
              {date: "2025-09-06", revenue: 500},
                 {date: "2025-09-10", revenue: 200},
    ];

    const paymentMethods = [
        {name: "Card", value: data.filter(d => d.method === "Card").length},
         {name: "Paypal", value: data.filter(d => d.method === "Paypal").length},
          {name: "Bank", value: data.filter(d => d.method === "Bank").length},
    ];
    const COLOR = ["#0088FE", "#00C49F", "#FFBB28"];

    return (
        <div style={{padding: 20}}>
         <h2>Transaction</h2>

         {/* summary widget */}
         <Row gutter={16} style={{marginBottom: 20}}>
            <Col span={8}><Card><Statistic title= "Total Revenue" value={`$${totalRevenue}`}/></Card></Col>
            <Col span={8}><Card><Statistic title= "Pending" value={pending}/></Card></Col>
            <Col span={8}><Card><Statistic title= "Refunds" value={refunds}/></Card></Col>
         </Row>
        {/* Filters */}
        <Row gutter={16} style={{marginBottom: 20}}>
            <Col><Input placeholder="Search by User or ID" value={search} onChange={handleSearch}/></Col>
            <Col>
            <Select defaultValue="All" onChange={handleStatus}>
                <Option value="All">All</Option>
                    <Option value="Completed">Completed</Option>
                        <Option value="Pending">Pending</Option>
                            <Option value="Failed">Failed</Option>
            </Select>
            </Col>
            <Col><RangePicker/></Col>
            <Col>
            <Button icon={<DownloadOutlined/>} onClick={exportExcel}>Export Excel</Button>
            </Col>
            <Col>
            <Button icon={<DownloadOutlined/>} onClick={exportPDF}>Export PDF</Button>
            </Col>
        </Row>

        {/* Table */}
        <Table columns={columns} dataSource={filteredData} rowKey="id"/>

        {/* Chart */}
        <Row gutter={18} style={{marginTop: 40}}>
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
            <Card title="Payment Method">
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie data={paymentMethods} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value" label>
                            {paymentMethods.map((entry, index)=> (
                                <Cell key={`cell-${index}`} fill={COLOR[index % COLOR.length]}/>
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
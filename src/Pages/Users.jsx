import { useState, useMemo, useEffect } from "react";
import { Card, Input, Button, Table, Space, Tag,  } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import axios from "axios";

export default function Users () {
    const [search, setSearch] = useState('')
    const [data, setData] = useState([])

    useEffect(()=> {
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(r => setData(r.data.map((u, i)=> ({key: i+1,
            name: u.name, email: u.email, role: i%3===0?  'Admin': 'Member', status: i%4===0?
            'inactive': 'active', signup: '2025-01-01'
        }))))
    },[])

    const filtered = useMemo(()=> data.filter(d => 
        d.name.toLowerCase().includes(search.toLowerCase()) || d.email.toLowerCase().includes(search.toLowerCase())
    ), [data, search])

    const columns = [
        {title: 'Name', dataIndex: 'name', key: 'name'},
          {title: 'Email', dataIndex: 'email', key: 'email'},
            {title: 'Role', dataIndex: 'role', key: 'role'},
              {title: 'Status', dataIndex: 'status', key: 'status', render: s=> <Tag color={s==='active'? 'success' : 'default'}></Tag>},
    ]

    return (
        <Card title="Users">
            <div style={{display: "flex", gap: 8, marginBottom: 12}}>
                <Input placeholder="Search User" value={search} onChange={e=>setSearch(e.target.value)}
                style={{width: 280}}/>
                <Button icon={<DownloadOutlined/>}>Export</Button>
            </div>
            <Table dataSource={filtered} columns={columns} pagination={{pageSize: 8}}/>
        </Card>
    )
}
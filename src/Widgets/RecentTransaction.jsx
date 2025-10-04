
import {Table, Tag} from 'antd'

const data = [
    {key: 1, id: 'TX001', amount: '$400', status: 'Completed', date: '2025-09-01'},
      {key: 2, id: 'TX002', amount: '$350', status: 'Pending', date: '2025-09-03'},
        {key: 3, id: 'TX003', amount: '$500', status: 'Completed', date: '2025-09-06'},
]

const columns = [
    {title: 'ID', dataIndex: 'id'},
     {title: 'Amount', dataIndex: 'amount'},
      {title: 'Status', dataIndex: 'status', render: s => <Tag color={s==='Completed' ? 'green' : 'orange'}>{s}</Tag>},
       {title: 'Date', dataIndex: 'date'},
]

export default function RecentTransaction() {
    return <Table dataSource={data} columns={columns} pagination={false} size='small'/>
}





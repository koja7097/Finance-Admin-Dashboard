import { List, Avatar } from "antd";

const users = [
    {name: "John Willie", activity: '120 actions'},
        {name: "Grace Paul", activity: '99 actions'},
            {name: "Alice Johnson", activity: '80 actions'},
]

export default function TopUsers(){
    return (
        <List
        itemLayout="horizontal"
        dataSource={users}
        renderItem={(u) => (
            <List.Item>
                <List.Item.Meta avatar={<Avatar>{u.name[0]}</Avatar>} 
                title={u.name} description={u.activity}/>
            </List.Item>
        )}
        />
    )
}
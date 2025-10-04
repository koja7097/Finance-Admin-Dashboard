import { useState } from "react";
import { List, Checkbox } from "antd";

const initialTasks = [
    {id: 1, text: "Send report to manager", done: false},
      {id: 2, text: "Review pull request", done: true},
        {id: 3, text: "Prepare meeting notes", done: false},
]

export default function TodoList(){
    const [task, setTask] = useState(initialTasks)

    const toggleTask = (id) => {
        setTask(task.map(t => t.id === id ? {...t, done: !t.done} : t))
    }

    return (
        <List 
        dataSource={task}
        renderItem={item => (
            <List.Item>
                <Checkbox checked={item.done} onChange={()=>toggleTask(item.id)}>{item.text}</Checkbox>
            </List.Item>
        )}
        />
    )
}
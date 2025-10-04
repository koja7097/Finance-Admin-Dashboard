


export default function Notification(){
    const notifications = [
        {id: 1, text: "New user registered", time: "2 min ago"},
         {id: 2, text: "Server Downtime Resolved", time: "1 hr ago"},
          {id: 3, text: "Payment recieved from client", time: "43 min ago"}, 
    ]; 
    return (
        <div>
            <h2>Notifications</h2>
            <ul style={{padding: "2px", margin: 12, color: "gray", fontWeight: 600}}>
                {notifications.map((n)=> (
                    <li key={n.id}>
                        {n.text} <small>({n.time})</small>
                    </li>
                ))}
            </ul> 
        </div>
    );
};
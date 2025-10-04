import { Timeline } from "antd";

export default function NotifyFeed(){
    return (
        <Timeline
        items={[
            {children: "New user Registered (Mary Oscar)"},
              {children: "Transaction TX004 completed"},
                {children: "Server Maintenace scheduled"},
                  {children: "New report available"},
        ]}
        />
    )
}
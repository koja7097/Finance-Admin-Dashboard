import { useState } from "react";
import { FaSun, FaMoon, FaPaperPlane , FaCheckDouble} from "react-icons/fa";



function Message() {
const [messages, setMessages] = useState([
    {id: 1, from: "Micheal", text: "Hey, can we schedule a meeting?", read: false, time: "10:22 AM"},
     {id: 2, from: "Maria", text: "Reports are ready", read: false, time: "2:16 PM"},
      {id: 3, from: "Fred", text: "Maria send me the files via email", read: false, time: "2:31 PM"},
       {id: 4, from: "Micheal", text: "Havent seen Molly's report yet, please i need to look at that ASAP", read: false, time: "4:03 PM"},
]);
const  [newMsg, setNewMsg] = useState("");
const [search, setSearch] = useState("");
const [dark, setDark] = useState(false);

const sendMessage = () => {
    if(!newMsg.trim()) return;
    const now =  new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit"});
    setMessages([...messages, {id: Date.now(), from: "You", text: newMsg, read: true, time}]);
    setNewMsg("");
};

return (
    <div 
    style={{
    display: "flex",
    flexDirection: "column",
    height: "85vh",
    borderRadius: "8px",
    overflow: "hidden",
    background: dark ? "linear-gradient(180deg, #111, #222)" : "url('https://www.transparenttextures.com/patterns/cubes.png')",
    backgroundColor: dark ? "#111" : "#f0f2f5",
    }}
    >
        {/* Header */}
    <div
    style={{
        padding: '12px 16px',
        background: dark ? '#222' : '#075E54',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontWeight: 'bold'
    }}
    >
        Messages
        <button
        onClick={()=> setDark(!dark)}
        style={{
            background: 'transparent',
            border: '1px solid white',
            color: 'white',
            borderRadius: "6opx",
            padding: "2rem 8px",
            cursor: "pointer",
        }}
     >{dark ? <FaSun color="orange"/> : <FaMoon color="skyblue"/>}
     </button>
    </div>

    {/* search */}
    <div style={{padding: '8px', background: dark ? '#111' : '#fff'}}>
        <input 
        type="text"
        placeholder="Search messages..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
            width: '100%',
            padding: '8px',
            borderRadius: '20px',
            border: '1px solid #ccc',
            outline: 'none',
        }}
         />
    </div>

    {/* Chat Area */}
    <div
    style={{
        flex: 1,
        overflowY: 'auto',
        padding: '10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    }}
    >
        {messages.filter((m)=> m.text.toLowerCase().includes(search.toLowerCase())
    )
    .map((m)=> (
        <div
        key={m.id}
        style={{alignSelf: m.from === "You" ? 'flex-end' : 'flex-start',
            background: m.from === "You" ? '#dcf8c6' : dark ? '#333' : "#fff",
            color: dark && m.from !== "You" ? "white" : "black",
            padding: "10px 14px",
            borderRadius: '18px',
            maxWidth: "70%",
            position: 'relative',
            boxShadow: "0 1px 2px rbga(0,0,0,0.2)",
        }}
        >
            <div style={{fontSize: '0.9rem'}}>
                {m.from !== "You" && <strong>{m.from}:</strong>}
                {m.text}
                </div>
        <div style={{
            fontSize: '0.7rem',
            marginTop: "4px",
            textAlign: 'right',
            color: 'gray'
        }}
        >
            {m.time}{""}
            {m.from === "You" && (
                <span style={{color: '#34B7F1'}}><FaCheckDouble size={10}/></span>
            )}
            </div>
            </div>

    ))}
    </div>

{/* input */}
<div
style={{
    padding: '8px',
    background: dark ? '#222' : "#fff",
    display: 'flex',
    gap: '8px',
}}
>
    <input
    value={newMsg}
    onChange={(e)=> setNewMsg(e.target.value)}
    placeholder="Type a message..."
    style={{
        flex: 1,
        padding: "10px 14px",
        borderRadius: "20px",
        border: "1px solid #ccc",
        outline: 'none'
    }}
    />
    <button
    onClick={sendMessage}
    style={{
        background: '#075E54',
        color: 'white',
        border: 'none',
        padding: '10px 16px',
        borderRadius: "50%",
        cursor: 'pointer'
    }}
    ><FaPaperPlane size={20}/></button>
</div>
    </div>
    
)
}

export default Message;
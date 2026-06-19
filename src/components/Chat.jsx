import Message from "./Message";
import { useState } from "react";

function Chat() {
  // 1. Fixed the state names to match line 12
  const [messages, setMessages] = useState([
    {
      text: "Hey",
      sender: "Hey Ammar!" 
    }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;
    
    // 2. State update works now
    setMessages([...messages, {
      text: input,
      sender: "user"
    }]);

    // 3. Clears the input field after sending
    setInput(""); 
  };

  return (
    <div className="chat-container">
      {/* Messages Area */}
      <div className="messages-area">
        {/* 4. Map through state array to dynamically show messages */}
        {messages.map((msg, index) => (
          <Message key={index} text={msg.text} sender={msg.sender} />
        ))}
      </div>

      {/* 5. Matches your class name: button-input */}
      <div className="button-input">
        <input 
          type="text" 
          placeholder="Message" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        {/* 6. Connected onClick to sendMessage */}
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chat;
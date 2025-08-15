import React, { useState } from 'react';

function MessageBoard() {
  const [messages, setMessages] = useState(["Hello all ! This is first message."]);
  const [input, setInput] = useState("");

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setMessages([...messages, input]);
    setInput("");
  };

  const handleDelete = (index) => {
    setMessages(messages.filter((_, i) => i !== index));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <form className="message-input-container" onSubmit={handleSubmit}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={input}
            onChange={handleInputChange}
          />
        </label>
        <button className="submit-message-button" type="submit">Submit</button>
      </form>
      <div className="board">
        {messages.map((msg, idx) => (
          <div className="message" key={idx}>
            <h1>{msg}</h1>
            <button className="delete-button" onClick={() => handleDelete(idx)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;

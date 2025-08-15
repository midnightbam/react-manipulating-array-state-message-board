import { useState } from "react";

function MessageBoard() {
const [todos ,setTodos] = useState([]) // รายการข้อความ
const [todolist ,setTodolist] = useState("")
const [inputValue ,setInputValue] = useState("") // ค่าที่ผู้ใช้พิมพ์

// ฟังก์ชันสำหรับเพิ่มข้อความใหม่
function submitHandle (event) {
  event.preventDefault();

  if (inputValue.trim() !== "") {
    setTodos([...todos, inputValue])
    setInputValue("")
  }
}

// ฟังก์ชันสำหรับลบข้อความออก
function ลบข้อความ (index) {
  const newTodos = todos.filter((_, i) => i !== index);
  setTodos(newTodos);
}

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputValue}
            onChange = {(event) => {
              setInputValue(event.target.value)
            }}
          />
        </label>
        <button className="submit-message-button" onClick={submitHandle}>Submit</button>
      </div>
      <div className="board">
        {todos.map((todo,index) => (
          <div className="message" key={index}>
          <h1>{todo}</h1>
          <button className="delete-button" onClick={() => ลบข้อความ(index)}>x</button>
          </div>
          ))}
      </div>
    </div>
  );
}

export default MessageBoard;

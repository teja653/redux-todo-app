
import React, { useState } from "react";
import { useDispatch } from "react-redux";

function TodoInput() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const addTodo = () => {
    if (text.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: text });
    setText("");
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Enter todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>
    </div>
  );
}

export default TodoInput;

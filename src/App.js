// src/App.js
import React from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { useDispatch } from "react-redux";

function App() {
  const dispatch = useDispatch();

  return (
    <div className="app">
      <h1>Redux TODO App</h1>
      <TodoInput />
      <TodoList />

      <button
        className="clear-btn"
        onClick={() => dispatch({ type: "CLEAR_ALL" })}
      >
        Clear All
      </button>
    </div>
  );
}

export default App;

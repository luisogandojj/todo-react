import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text, status: "pendiente" }]);
  };

  const changeStatus = (id) => {
    setTodos(
      todos.map((t) => {
        if (t.id === id) {
          let next;
          if (t.status === "pendiente") next = "proceso";
          else if (t.status === "proceso") next = "hecha";
          else next = "pendiente";
          return { ...t, status: next };
        }
        return t;
      })
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="container">
      <h1>ToDo List</h1>

      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} changeStatus={changeStatus} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;


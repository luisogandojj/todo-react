import { useState } from "react";

function TodoForm({ addTodo }) {
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        addTodo(text);
        setText("");
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <input
                type="text"
                placeholder="Escribe una tarea..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button>Añadir</button>
        </form>
    );
}

export default TodoForm;

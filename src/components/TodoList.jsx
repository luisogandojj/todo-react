import TodoItem from "./TodoItem";

function TodoList({ todos, toggleTodo, deleteTodo }) {
    return (
        <ul className="todo-list">
            {todos.map((t) => (
                <TodoItem
                    key={t.id}
                    todo={t}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                />
            ))}
        </ul>
    );
}

export default TodoList;

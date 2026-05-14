import TodoItem from "./TodoItem";

function TodoList({ todos, changeStatus, deleteTodo }) {
    return (
        <ul className="todo-list">
            {todos.map((t) => (
                <TodoItem
                    key={t.id}
                    todo={t}
                    changeStatus={changeStatus}
                    deleteTodo={deleteTodo}
                />
            ))}
        </ul>
    );
}

export default TodoList;

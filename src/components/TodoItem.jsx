function TodoItem({ todo, changeStatus, deleteTodo }) {
    return (
        <li className={`todo-item ${todo.status}`}>
            <span onClick={() => changeStatus(todo.id)}>
                {todo.text}
                <small className="estado">({todo.status})</small>
            </span>

            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                X
            </button>
        </li>
    );
}

export default TodoItem;

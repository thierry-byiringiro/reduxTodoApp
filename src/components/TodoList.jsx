import TodoItem from "./TodoItem";

function TodoList({ todos, onDelete }) {
  return (
    <ul className="w-full font-semibold flex flex-col space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default TodoList;
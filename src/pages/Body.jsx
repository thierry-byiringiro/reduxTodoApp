import { useLoaderData, useRevalidator } from "react-router-dom";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import { useSelector } from "react-redux";

function Body() {
  const data = useSelector(state => state.todo.value);
  return (
    <div className="w-full p-4 flex flex-col space-y-5">
      <TodoForm />
      {data.length > 0 && (
        <TodoList />
      )}
    </div>
  );
}

export default Body;
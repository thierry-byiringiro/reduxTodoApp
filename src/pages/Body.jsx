import { useLoaderData, useRevalidator } from "react-router-dom";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export async function action({ request }) {
  const formData = await request.formData();

  const todo = {
    id: crypto.randomUUID(),
    text: formData.get("task"),
  };

  const currentTodos = JSON.parse(localStorage.getItem("task") || "[]");
  currentTodos.push(todo);
  localStorage.setItem("task", JSON.stringify(currentTodos));
  return null;
}

export function loader() {
  const currentTodos = JSON.parse(localStorage.getItem("task") || "[]");
  return currentTodos;
}

function Body() {
  const data = useLoaderData();
  const { revalidate } = useRevalidator();

  function deleteTodo(id) {
    const currentTodos = JSON.parse(localStorage.getItem("task") || "[]");
    const updatedTodos = currentTodos.filter((el) => el.id !== id);
    localStorage.setItem("task", JSON.stringify(updatedTodos));
    revalidate();
  }

  return (
    <div className="w-full p-4 flex flex-col space-y-5">
      <TodoForm />
      {data.length > 0 && (
        <TodoList todos={data} onDelete={deleteTodo} />
      )}
    </div>
  );
}

export default Body;
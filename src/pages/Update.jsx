import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { redirect, useLoaderData, useNavigate } from "react-router-dom";
import { Form } from "react-router-dom";
import { update } from "../features/todos";

export function loader({ params }) {
  return params.id;
}
function Update() {
  const data = useLoaderData();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentTodos = useSelector((state) => state.todo.value);
  const getDesiredTodo = currentTodos.find((el) => el.id === data);
  const [text, setText] = useState(getDesiredTodo?.text || "");
  function handleUpdate(e) {
    e.preventDefault(); 
    const formData = new FormData(e.target);
    const newTodo = formData.get("task");
    dispatch(
      update({
        id: data,
        text: newTodo,
      }),
    );
    navigate("/");
  }
  return (
    <>
      <form
        method="post"
        onSubmit={handleUpdate}
        className="flex space-x-3 mt-10 p-2"
      >
        <input
          type="text"
          name="task"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="h-10 rounded-md border-2 w-full px-3 outline-none focus:ring-1"
        />

        <input
          type="submit"
          value="Update"
          className="flex items-center justify-center rounded-md p-2 w-20 bg-blue-950 text-[#E1D9D1] font-semibold hover:opacity-90 transition"
        />
      </form>
    </>
  );
}
export default Update;

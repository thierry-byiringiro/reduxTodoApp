import { useDispatch } from "react-redux";
import { Form } from "react-router-dom";
import { add } from "../features/todos";
function TodoForm() {
  const dispatch = useDispatch();
  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const text = formData.get("task");

    const todo = {
      id: crypto.randomUUID(),
      text: text,
      completed : true,
    };
    dispatch(add(todo));
  }
  return (
    <form method="post" onSubmit={handleSubmit} className="flex space-x-3">
      <input
        type="text"
        placeholder="e.g: Make a coffee"
        name="task"
        className="h-10 rounded-md border-2 w-full px-3 outline-none focus:ring-1"
        required
      />

      <input
        type="submit"
        value="Add"
        className="flex items-center justify-center rounded-md w-20 bg-blue-950 text-[#E1D9D1] font-semibold hover:opacity-90 transition"
      />
    </form>
  );
}

export default TodoForm;

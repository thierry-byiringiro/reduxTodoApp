import { Form } from "react-router-dom";

function TodoForm() {
  return (
    <Form method="post" className="flex space-x-3">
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
    </Form>
  );
}

export default TodoForm;
import { NavLink } from "react-router-dom";
import del from "../assets/delete.png";
import upd from "../assets/edit.png";
import { useDispatch, useSelector } from "react-redux";
import { remove } from "../features/todos";
function TodoList() {
 const dispatch = useDispatch();
  const todos = useSelector((state) => state.todo.value);
  return (
    <ul className="w-full font-semibold flex flex-col space-y-3">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between items-center bg-whitesmoke shadow-md rounded-md px-3 py-2 hover:shadow-xl transition cursor-pointer"
        >
          <span className="truncate">{todo.text}</span>
          <div className="flex space-x-4">
            <NavLink
              to={`/${todo.id}`}
              className="w-5 h-5 opacity-70 hover:opacity-100 transition"
            >
              <img src={upd} alt="edit" />
            </NavLink>

            <button
              onClick={() => dispatch(remove(todo.id))}
              className="w-5 h-5 opacity-70 hover:opacity-100 transition"
            >
              <img src={del} alt="delete" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;

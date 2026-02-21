import { useSelector, useDispatch } from "react-redux";
import { setSearchText, setFilter, toggleTheme } from "../slice/todoSlice";
import TodoList from "./TodoList";
import AddButton from "./AddButton";
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";

function TodoContainer() {
  const dispatch = useDispatch();
  const { searchText, filter, theme } = useSelector((state) => state.todo);
  //   const searchText = useSelector((state) => state.todo.searchText);
  //   const filter = useSelector((state) => state.todo.filter);

  return (
    <div
      className={` w-[800px] min-h-[800px] rounded-xl shadow-lg p-6 relative transition-colors duration-300 ${theme === "dark" ? "bg-gray-900 text-white" : "bg-white text-black"}`}
    >
      <h1 className="text-xl font-bold mb-4 flex justify-center">TODO LIST</h1>

      <div className="flex gap-2 mb-4 items-center">
        <input
          type="text"
          value={searchText}
          onChange={(e) => dispatch(setSearchText(e.target.value))}
          placeholder="Search note..."
          className={`border border-blue-500/40 rounded p-2 flex-1 shadow
            ${
              theme === "dark"
                ? "bg-gray-800 text-white border-gray-600"
                : "bg-white text-black"
            }`}
        />

        <select
          value={filter}
          onChange={(e) => dispatch(setFilter(e.target.value))}
          className={`border rounded p-2
            ${
              theme === "dark"
                ? "bg-blue-500 text-white border-gray-600"
                : "bg-blue-500 text-white"
            }`}
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="active">Active</option>
        </select>

        <button
          className="px-3 h-9 py-2 bg-blue-500 text-white rounded"
          onClick={() => dispatch(toggleTheme())}
        >
          {theme === "dark" ? <MdLightMode /> : <MdDarkMode />}
        </button>
      </div>

      <TodoList />
      <AddButton />
    </div>
  );
}

export default TodoContainer;

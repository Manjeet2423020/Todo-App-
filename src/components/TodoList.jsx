import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, deleteTodo, startEdit } from "../slice/todoSlice";

function TodoList() {
  const { todos, searchText, filter } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  //filter logic

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesFilter =
      filter === "all"
        ? true
        : filter === "completed"
          ? todo.completed
          : !todo.completed;

    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <div className=" w-130 ml-25">
        <div className="space-y-3 ">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="border-b border-gray-300 pb-2 flex items-center gap-2"
            >
              <div className="w-full">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                />
                <span
                  className={`${todo.completed ? "line-through text-gray-400" : ""}`}
                >
                  {todo.title}
                </span>
              </div>

              {/* delete or edit button */}

              <div className="flex gap-2">
                <button
                  className="px-2 py-1 bg-blue-500 text-white rounded text-sm"
                  onClick={() => dispatch(startEdit(todo))}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 bg-blue-500 text-white rounded text-sm"
                  onClick={() => dispatch(deleteTodo(todo.id))}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default TodoList;

import { useContext, useState } from "react";
import { TodoContext } from "./TodoContext";

const Todo = () => {
  const { state, dispatch } = useContext(TodoContext);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;

    dispatch({
      type: "ADD_TODO",
      payload: { id: Date.now(), text, completed: false },
    });
    setText("");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold text-center mb-5">Todo List</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Yangi todo..."
        />

        <button
          onClick={addTodo}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Qo‘shish
        </button>
      </div>

      <ul className="space-y-3">
        {state.todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between bg-gray-100 py-2 px-3 rounded-lg shadow"
          >
            {editId === todo.id ? (
              <div className="flex w-full gap-2">
                <input
                  className="flex-1 border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />

                <button
                  onClick={() => {
                    dispatch({
                      type: "EDIT_TODO",
                      payload: { id: todo.id, newText: editText },
                    });
                    setEditId(null);
                  }}
                  className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
                >
                  Save
                </button>

                <button
                  onClick={() => setEditId(null)}
                  className="bg-gray-500 text-white px-3 py-1 rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span
                  onClick={() =>
                    dispatch({ type: "TOGGLE_TODO", payload: todo.id })
                  }
                  className={`flex-1 cursor-pointer ${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.text}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditId(todo.id);
                      setEditText(todo.text);
                    }}
                    className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      dispatch({ type: "DELETE_TODO", payload: todo.id })
                    }
                    className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700"
                  >
                    X
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;

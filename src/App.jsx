import { useReducer, useState } from "react";
import initialState from "./components/TodoList"; 


function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case "START_EDIT":
      return state.map((todo) =>
        todo.id === action.payload ? { ...todo, isEditing: true } : todo
      );

    case "SAVE_EDIT":
      return state.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, title: action.payload.title, isEditing: false }
          : todo
      );

    case "DELETE":
      return state.filter((todo) => todo.id !== action.payload);

    case "ADD":
      return [
        {
          id: Date.now(),
          title: action.payload,
          completed: false,
          isEditing: true,
        },
        ...state
      ];

    default:
      return state;
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, initialState);
  const [newTask, setNewTask] = useState("");
  const [editValues, setEditValues] = useState({});

  const handleAdd = () => {
    if (!newTask.trim()) return;
    dispatch({ type: "ADD", payload: newTask });
    setNewTask("");
  };

  return (
    <div>
      <h1>Todo List App</h1>

      <input
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={handleAdd}>Add</button>

      {todos.map((todo) => (
        <div key={todo.id}>
          {todo.isEditing ? (
            <>
              <input
                value={editValues[todo.id] ?? todo.title}
                onChange={(e) =>
                  setEditValues((prev) => ({
                    ...prev,
                    [todo.id]: e.target.value,
                  }))
                }
              />
              <button
                onClick={() =>
                  dispatch({
                    type: "SAVE_EDIT",
                    payload: {
                      id: todo.id,
                      title: editValues[todo.id] ?? todo.title,
                    },
                  })
                }
                style={{ marginLeft: "5px" }}
              >
                Save
              </button>
            </>
          ) : (
            <>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: "TOGGLE", payload: todo.id })}
              />

              <span style={{ marginLeft: "5px" }}>{todo.title}</span>

              <button
                onClick={() =>
                  dispatch({ type: "START_EDIT", payload: todo.id })
                }
                style={{ marginLeft: "10px" }}
              >
                Edit
              </button>

              <button
                disabled={!todo.completed}
                onClick={() => dispatch({ type: "DELETE", payload: todo.id })}
                style={{ marginLeft: "5px" }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

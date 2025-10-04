import { useSelector, useDispatch } from "react-redux";
import AddForm from "./AddForm";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";
import "./Todo.css";


export default function Todo() {
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  const deleteHandler = (id) => {
    console.log("Deleted", id);
    dispatch(deleteTodo(id));
  };

  
  const doneHandler = (id) => {
    console.log("Marked as done", id);
    dispatch(markAsDone(id));
  };

  return (
    <>
      <AddForm />
      <h3>Todos</h3>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.isDone ? "line-through" : "none",
                color: todo.isDone ? "gray" : "black",
              }}
            >
              {todo.task}
            </span>
            <button onClick={() => doneHandler(todo.id)}>
              {todo.isDone ? "Undo" : "Mark as Done"}
            </button>
            <button onClick={() => deleteHandler(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

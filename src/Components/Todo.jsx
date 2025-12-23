import axios from "axios";
import React, { useEffect, useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState([]);
  const [title, setTitle] = useState("");
  const [discription, setDiscription] = useState("");

  // FETCH TODOS
  const fetchTodo = async () => {
    const res = await axios.get("http://localhost:3333/todo");
    setTodo(res.data);
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  // ADD TODO
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !discription) return;

    const data = {
      title,
      discription,
      completed: false,
    };

    await axios.post("http://localhost:3333/todo", data);
    fetchTodo();

    setTitle("");
    setDiscription("");
  };

  // DELETE TODO ✅ FIXED
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3333/todo/${id}`);
    fetchTodo();
  };

  // UPDATE TODO (COMPLETE)
  const handleUpdate = async (t) => {
    await axios.put(`http://localhost:3333/todo/${t._id}`, {
      completed: !t.completed,
    });
    fetchTodo();
  };

  return (
    <div className="todo">
      <div className="part1">
        <form onSubmit={handleSubmit}>
          <h1>CREATE TODO</h1>

          <input
            type="text"
            placeholder="Enter the title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={discription}
            onChange={(e) => setDiscription(e.target.value)}
          />

          <button type="submit">
            <i className="fa-solid fa-file"></i> ADD
          </button>
        </form>
      </div>

      <div className="part2">
        <div className="todo-container">
          {todo.map((t) => (
            <div
              className={`item ${t.completed ? "finished" : ""}`}
              key={t._id}
            >
              {t.completed ? (
                <>
                  <strike><h2>{t.title}</h2></strike>
                  <strike><p>{t.discription}</p></strike>
                </>
              ) : (
                <>
                  <h2>{t.title}</h2>
                  <p>{t.discription}</p>
                </>
              )}

              <div className="action">
                <button className="check" onClick={() => handleUpdate(t)}>
                  {t.completed ? (
                    <i className="fa-solid fa-xmark"></i>
                  ) : (
                    <i className="fa-solid fa-circle-check"></i>
                  )}
                </button>

                <button
                  className="trash"
                  onClick={() => handleDelete(t._id)}
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;

import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Study React", completed: true },
    { id: 2, text: "Build Todo Manager", completed: false },
    { id: 3, text: "Prepare presentation", completed: false },
  ]);

  const [task, setTask] = useState("");

  function addTask(event) {
    event.preventDefault();

    if (task.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  function deleteTask(id) {
    setTasks(
      tasks.filter((item) => item.id !== id)
    );
  }

  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  return (
    <main className="app">

      <div className="container">

        <header>
          <p className="label">TASK MANAGEMENT</p>
          <h1>My Todo List</h1>
          <p className="subtitle">
            Organize your work. Complete your goals.
          </p>
        </header>

        <section className="stats">

          <div>
            <span>Total</span>
            <strong>{tasks.length}</strong>
          </div>

          <div>
            <span>Completed</span>
            <strong>{completedTasks}</strong>
          </div>

          <div>
            <span>Remaining</span>
            <strong>
              {tasks.length - completedTasks}
            </strong>
          </div>

        </section>

        <form
          className="add-form"
          onSubmit={addTask}
        >
          <input
            type="text"
            placeholder="What do you need to do?"
            value={task}
            onChange={(event) =>
              setTask(event.target.value)
            }
          />

          <button type="submit">
            + Add Task
          </button>
        </form>

        <section className="task-list">

          {tasks.length === 0 ? (

            <div className="empty">
              No tasks yet. Add your first task!
            </div>

          ) : (

            tasks.map((item) => (

              <div
                className={`task ${
                  item.completed ? "completed" : ""
                }`}
                key={item.id}
              >

                <button
                  className="check"
                  onClick={() =>
                    toggleTask(item.id)
                  }
                >
                  {item.completed ? "✓" : ""}
                </button>

                <span className="task-text">
                  {item.text}
                </span>

                <button
                  className="delete"
                  onClick={() =>
                    deleteTask(item.id)
                  }
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </section>

        <footer>
          <span>Todo Manager</span>
          <span>Built with React</span>
        </footer>

      </div>

    </main>
  );
}

export default App;
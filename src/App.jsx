import { useState, useReducer } from "react";
import AddTask from "./components/AddTask";
import TaskLists from "./components/TaskLists";
import taskReducer from "./reducers/taskReducer.js";
import Effect from "./components/Effect";
const initialTasks = [
  {
    id: crypto.randomUUID(),
    title: "Let's learn JavaScript",
    done: true
  },
  {
    id: crypto.randomUUID(),
    title: "Nextjs is awesome",
    done: false
  },
  {
    id: crypto.randomUUID(),
    title: "React is all about pattern",
    done: false
  }
];

const App = () => {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  const handleAddTask = newTask => {
    dispatch({
      type: "added",
      task: newTask
    });
  };

  const handleEditTask = newTask => {
    dispatch({
      type: "edited",
      task: newTask
    });
  };

  const handleDeleteTask = taskId => {
    dispatch({
      type: "deleted",
      id: taskId
    });
  };

  return (
    <div className="p-2">
      <Effect />
    </div>
  );
};

export default App;

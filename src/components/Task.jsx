import { useState } from "react";
const Task = ({ task, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex gap-3 items-center">
    
      <div className="flex">
        <input
          type="checkbox"
          onChange={e =>
            onEdit({
              ...task,
              done: e.target.checked
            })
          }
          checked={task.done}
        />
        {isEditing ? (
          <input
            value={task.title}
            onChange={e =>
              onEdit({
                ...task,
                title: e.target.value
              })
            }
            className="mx-2 outline-none border-2 border-black"
            type="text"
          />
        ) : (
          <p>{task.title}</p>
        )}
        <button
          onClick={() => setIsEditing(!isEditing)}
          className=" px-3 rounded border-2 border-black bg-gray-100"
        >
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className=" px-3 rounded border-2 border-black bg-gray-100"
      >
        Delete
      </button>
    </div>
  );
};

export default Task;

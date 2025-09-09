import { useState } from "react";
const AddTask = ({ onAddTask }) => {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        className="mx-2 outline-none border-2 border-black"
        type="text"
      />
      <button
        onClick={() => {
          if (text !== "") {
            onAddTask({
              id: crypto.randomUUID(),
              title: text,
              done: false
            });
          }

          setText("");
        }}
        className=" px-3 rounded border-2 border-black bg-gray-100"
      >
        Add
      </button>
    </div>
  );
};

export default AddTask;

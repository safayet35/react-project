import Task from "./Task";
const TaskLists = ({ tasks, onEdit ,onDelete}) => {
  return (
    <div>
      <h1 className="font-extrabold text-3xl my-3">All Tasks</h1>
      {tasks.map(task => (
        <Task onDelete={onDelete} onEdit={onEdit} key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskLists;

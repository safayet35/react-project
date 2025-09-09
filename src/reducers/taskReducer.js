export default function taskReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, action.task];
      break;
    case "edited":
      return tasks.map(t => {
        if (t.id === action.task.id) {
          return action.task;
        } else {
          return t;
        }
      });
      break;

    case "deleted":
      return tasks.filter(task => task.id !== action.id);
      break;

    default:
      throw Error(`There was an error on ${action.type} this action`);
  }
}

export default function ToDo ({task,isDone}) {
        if(isDone === true){
            return <li>Done: {task}</li>
        }
        else(isDone === false)
            return <li>Pending: {task}</li>
}
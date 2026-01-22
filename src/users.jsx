import { use } from "react"
import User from "./user"

export default function Users({fetchUser}){

    const users = use(fetchUser)

    return(
        <div>
            <h3>User: {users.length}</h3>
            {
                users.map(user => <User key={user.id} user={user}></User>)
            }
        </div>
    )
}
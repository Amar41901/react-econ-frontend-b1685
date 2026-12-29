import { useState } from "react";
import usersSlice, {addUser, removeUser} from '../features/usersSlice';
import {
    useDispatch,
    useSelector
} from "react-redux";

function UsersJson(){
    const [registeredUsers, setRegisteredUsers ] = useState(null);
    const users = useSelector((state)=> state.usersdata);
    console.log("Received users data in usersjson file: ", users, typeof users);
    return(
    <>
        <h1>Users json file</h1>
        <p>User Received: {users[0].email}</p>
    </>
)
}

export default UsersJson;
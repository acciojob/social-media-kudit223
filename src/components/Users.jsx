import React from "react";
import { Link } from "react-router-dom";

function Users(){
    const user=['udit kumar','harsh vardhan','happy singh']
    return(
        <div className="" style={{padding:'20px'}}>
            <h1>Users</h1>
            <ul>
                {user.map((item,index)=>{
                    return <li key={index}><Link>{item}</Link></li>
                })}
            </ul>
        </div>
    )
}

export default Users;
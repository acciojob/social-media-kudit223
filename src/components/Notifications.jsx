import React from "react";

function Notifications({posts}){
    return(
        <section className="notificationsList">
            <h1>Notifications</h1>
            <div>
                {console.log(posts)}
                {posts.map(item=>{
                    return (
                        <div key={item.id}>
                            <p><strong>{item.author}</strong> {item.content}</p>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}


export default Notifications ;
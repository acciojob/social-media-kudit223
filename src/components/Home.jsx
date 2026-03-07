import React from "react";
import CreateNewPost from "./CreateNewPost";
import Posts from "./Posts";

function Home({setPosts,posts}){

    return(
        <div className="">
            <CreateNewPost posts={posts} setPosts={setPosts}/>
            <Posts posts={posts}/>
        </div>
    )
}

export default Home;
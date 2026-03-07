import React from "react";
import CreateNewPost from "./CreateNewPost";
import Posts from "./Posts";

function Home({setPosts,posts}){

    return(
        <>
            <CreateNewPost posts={posts} setPosts={setPosts}/>
            <Posts posts={posts}/>
        </>
    )
}

export default Home;
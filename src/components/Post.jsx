import React from "react";
import { Link, useParams } from "react-router-dom";

function Post({posts,setPosts}){
    const {id} = useParams();
    const post=posts.filter(item=>item.id===Number(id))[0];
    return(
        <div className="post">
            <h1>{post.title}</h1>
            <p>{`by ${post.author}`}</p>
            <p>{post.content}</p>
            <button><Link to={`/post/edit/${post.id}`}>Edit Post</Link></button>
        </div>
    )
}

export default Post;
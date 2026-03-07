import React, { useState } from "react";
import { Link } from "react-router-dom";
function Posts({ posts }) {
    const [thumbsupCount,setThumbsupCount]=useState(0);
    const [coneCount,setConeCount]=useState(0);
    const [heartCount,setHeartCount]=useState(0);
    const [rocketCount,setRocketCount]=useState(0);
    const [eyesCount,setEyesCount]=useState(0);
    
  return (
    <div>
      <h1>Posts</h1>
      <div className="posts-list" style={{ paddingTop: "10px" }}>
        {posts.map((post) => {
          return (
            <div
              style={{ padding: "10px", border: "1px solid grey" }}
              key={post.id}
            >
              <h3>{post.title}</h3>
              <p>{`by ${post.author}`}</p>
              <p>{post.content}{post.edited&&<span> {post.edited}</span>}</p>
              <div>
                <button onClick={()=>setThumbsupCount((prev)=>prev+1)}>👍{thumbsupCount}</button>
                <button onClick={()=>setConeCount((prev)=>prev+1)}>🎉{coneCount}</button>
                <button onClick={()=>setHeartCount((prev)=>prev+1)}>❤️{heartCount}</button>
                <button onClick={()=>setRocketCount((prev)=>prev+1)}>🚀{rocketCount}</button>
                <button onClick={()=>setEyesCount((prev)=>prev+1)}>👀{eyesCount}</button>
              </div>
              
              <button>
                <Link to={`/posts/${post.id}`}>View Post</Link>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Posts;

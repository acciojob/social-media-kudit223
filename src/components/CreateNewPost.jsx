import React, { useRef, useState } from "react";
import Posts from "./Posts";

function CreateNewPost({setPosts,posts}){
   
    let postTitle=useRef(null);
    let postAuthor=useRef(null);
    let postContent=useRef(null);

    const handlePost=(e)=>{
        e.preventDefault();

        const postTitleValue=postTitle.current.value;
        const postContentValue=postContent.current.value;
        const index=postAuthor.current.selectedIndex;
        const postAuthorValue=postAuthor.current.options[index].text;

        if(!postAuthorValue||!postTitleValue||!postContentValue){
            alert('please enter all details')
            return;
        }
        setPosts(()=>{
            return [...posts,{title:postTitleValue,
                author:postAuthorValue,
                content:postContentValue,
                id:Date.now(),
                date:new Date(),
            }
            ]
        });
        postTitle.current.value='';
        postContent.current.value='';
        
    }

    return(
        <div style={{paddingLeft:'30px',paddingTop:'10px'}}>
            <h2>Add a New Post</h2>
            <form>
                <label htmlFor="postTitle">Post Title:</label>
                <input ref={postTitle} type="text" name="" id="postTitle" placeholder="what's on your mind?" />

                <label htmlFor="postAuthor">Author:</label>
                <select ref={postAuthor} name="" id="postAuthor">
                    <option value=">udit kumar">udit kumar</option>
                    <option value="harsh vardhan">harsh vardhan</option>
                    <option value="happy singh">happy singh</option>
                </select>

                <label htmlFor="postContent">Content:</label>
                <textarea ref={postContent} id="postContent"></textarea>

                <button id="savePost" onClick={handlePost}>Save Post</button>

            </form>
        </div>
    )
}

export default CreateNewPost;
import React ,{useRef} from "react";
import { useParams} from "react-router-dom";

function EditPost({posts,setPosts}){
    const {id}=useParams();
    const post=posts.filter(item=>item.id===Number(id))[0];
    const postTitle=useRef(null);
    const postContent=useRef(null);

    const handleClick=(e)=>{

         e.preventDefault();

        const postTitleValue=postTitle.current.value;
        const postContentValue=postContent.current.value;
        if(!postTitleValue||!postContentValue){
            alert('please enter all details')
            return;
        }
        setPosts((prevPosts)=>{
            return prevPosts.filter(item=>item.id!==Number(id))
        });
        setPosts((prevPosts)=>{
            post.title=postTitleValue;
            post.content=postContentValue;
            post.edited='edited';
            return [...prevPosts,post];
        });
        postTitle.current.value='';
        postContent.current.value='';
    }

    return(
        <div className="post">
            <h1>Edit Post</h1>
            <form action="">
                <label htmlFor="postTitle">Post Title:</label>
                <input ref={postTitle} type="text" name="" id="postTitle" />

                <label htmlFor="postContent">Content:</label>
                <textarea ref={postContent} name="" id="postContent "></textarea>
                <button onClick={handleClick}>Save Post</button>
            </form>
        </div>
    )
}

export default EditPost;
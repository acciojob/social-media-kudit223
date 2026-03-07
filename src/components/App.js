
import React,{useState} from "react";
import './../styles/App.css';
import {Routes, Route } from "react-router-dom";
import Posts from "./Posts";
import Header from "./Header";
import Post from "./Post";
import Users from "./Users";
import Home from "./Home";
import EditPost from "./EditPost";
import Notifications from "./Notifications";

const App = () => {
   const [posts,setPosts]=useState([]);
  return (
    <div className="App ">
      <Header/>
        <Routes>
          <Route path="/" element={<Home setPosts={setPosts} posts={posts}/>}/>
          <Route path="/users" element={<Users/>}/>
          <Route path='/posts/:id' element={<Post posts={posts}/>}/>
          <Route path="/post/edit/:id" element ={<EditPost posts={posts} setPosts={setPosts}/>}/>
          <Route path="/notifications" element={<Notifications posts={posts}/>}/>
        </Routes>
    </div>
  )
}

export default App

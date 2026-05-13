import React, { useState, useEffect } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err));
  }, []);

  if (posts.length === 0) return <h2>Loading posts...</h2>;

  return (
    <div className="container mt-3">
      {posts.map(post => (
        <div key={post.id} className="card mb-4">

          {/* Header */}
          <div className="card-header d-flex align-items-center">
            <img
              src={post.user.profilePic}
              alt={post.user.username}
              className="rounded-circle me-2"
              width="40"
            />
            <b>{post.user.username}</b>
          </div>
             
          {/* Post Image */}
          <img src={post.images[0]} className="card-img-top" alt="post" />

          {/* Caption */}
          <div className="card-body">
            <p><b>{post.user.username}</b> {post.caption}</p>
            <p>❤️ {post.likes} likes</p>
            <p className="text-muted">{post.location}</p>
          </div>

        </div>
      ))}
      
    </div>
  );
}

export default Posts;
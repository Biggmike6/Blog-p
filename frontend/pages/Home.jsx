import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [content, setContent] = useState([]);
  useEffect(() => {
    fetch("http://10.10.86.129:5000/posts")
      .then((res) => res.json())
      .then((data) => {
        setContent(data.data);
      });
  }, []);
  return (
    <>
      <div className="bodyContainer">
        <div className="homeContainer">
          <h1>Welcome</h1>
          <p>
            Welcome to Mike's Verse where tech, anime, music, and everyday life
            all connect. I share thoughts on coding, creativity, and the culture
            that fuels both. Stick around for stories, insights, and chill
            conversations about the things that keep our world moving one post
            at a time.
          </p>
        </div>
        <div className="blogContentHeader">
          <h2>Blog contents</h2>
        </div>
        <div className="newsContents">
          {content.map((item) => (
            <div className="newcontent" key={item.id}>
              <p className="title"> {item.title}</p>
              <p className="author"> <i className="bx bx-user" /> {item.author}</p>
              <p> {item.contents.slice(0, 200)}...</p>
              <span>
              <Link to={`/${item.id}`}>
                 Read More 
              </Link>
              <i class="bx bx-arrow-right-stroke" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

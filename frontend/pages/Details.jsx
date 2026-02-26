import React from "react";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function Details() {
  const { id } = useParams();
  const [content, setContent] = useState(null);

  useEffect(() => {
    fetch(`http://10.10.86.129:5000/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setContent(data.data);
      });
  }, [id]);

  if (!content) return <p> No contents found</p>;
  return (
    <>
      <div className="contentsContainer">
        <div className="backToHome">
          <i class="bx bx-arrow-left-stroke" />
          <Link to="/">Home</Link>
        </div>
        <div className="newcontents" key={content.id}>
          <p> <span>Title:</span> {content.title}</p>
          <p> <span>Content:</span> {content.contents}</p>
          <p> <span>Author:</span> {content.author}</p>
        </div>
      </div>
    </>
  );
}

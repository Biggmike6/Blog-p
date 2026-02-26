import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function CreatePost({ onClose }) {
  const [data, setData] = useState({
    title: "",
    contents: "",
    author: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://10.10.86.129:5000/posts", data);

      console.log("Post created:", response.data);

      // Reset form
      setData({
        title: "",
        contents: "",
        author: "",
      });

      Swal.fire({
        title: "Post Creation",
        text: "post created successfully",
        icon: "success",
      });
      onClose();
    } catch (error) {
      console.error("Error creating post:", error);
      Swal.fire({
        title: "Post Creation",
        text: "post creation failed",
        icon: "error",
      });
    }
  };

  return (
    <>
      <div className="formContainer">
        <form onSubmit={handleSubmit}>
          <div className="formHeader">
            <h1>Create Blog Post</h1>
          </div>

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={data.title}
            onChange={handleChange}
          />

          <textarea
            name="contents"
            placeholder="Contents"
            value={data.contents}
            onChange={handleChange}
          ></textarea>

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={data.author}
            onChange={handleChange}
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

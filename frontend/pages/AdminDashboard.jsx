import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CreatePost from "./CreatePost";

export default function AdminDashboard() {
  const [showForm, setShowForm] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [content, setContent] = useState([]);

  useEffect(() => {
    fetch("http://10.10.86.129:5000/posts")
      .then((res) => res.json())
      .then((data) => {
        setContent(data.data);
      });
  }, []);

  //  adding mobile responsiveness
  function handleMobile() {
    setMobile((open) => !open);
  }

  //   Adding the deleting functionality

  const handleDelete = async (id) => {
    const isConfirm = window.confirm("Do you want to delete this post");

    if (!isConfirm) return;
    try {
      const response = await fetch(`http://10.10.86.129:5000/posts/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (response.ok) {
        // If successful, remove the post from the state (UI)
        setContent(content.filter((item) => item.id !== id));
        alert("Post deleted successfully"); // Optional: Display success message
      } else {
        alert("failed to delete post"); // Display error message
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete the content. Please try again.");
    }
  };

  const publishedPost = content.filter((item) => item.id).length;
  return (
    <>
      <div className="dashboardWrapper">
        <div className={`dashboardLinks ${mobile ? "open" : ""}`}>
          <div className="dashboardLinksHeader">
            <h2>Admin Panel</h2>
            <div className="close" onClick={handleMobile}>
              <i className="bx bx-x" />
            </div>
          </div>

          <div className="dashLinks">
            <span onClick={() => setShowForm(false)}>Dashboard</span>
            <span onClick={() => setShowForm(true)}>Create post</span>
            <span>Manage Post</span>
            <span>Settings</span>
          </div>
        </div>
        <div className="dashboardContents">
          <div className="nameContainer">
            <div className="dashName">
              <h2>Dashboard Overview</h2>
              <div className="menu" onClick={handleMobile}>
                <i className={`bx ${mobile ? "bx-x" : "bx-menu"}`} />
              </div>
            </div>
            <div className="createPost">
              <button onClick={() => setShowForm(true)}>Create Post</button>
            </div>
          </div>

          {!showForm && (
            <>
              <div className="featuresContainer">
                <div className="features">
                  <p>Total Post</p>
                  <h2>{publishedPost}</h2>
                </div>
                <div className="features">
                  <p>Published</p>
                  <h2>{publishedPost}</h2>
                </div>
                <div className="features">
                  <p>Draft</p>
                  <h2>0</h2>
                </div>
              </div>

              <div className="tableWrapper">
                <h2>Recent Posts</h2>
                <div className="tableContainer">
                  <table>
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {content.map((item) => (
                        <tr key={item.id}>
                          <td>{item.title}</td>
                          <td>
                            <div className="actionBtn">
                              <button>Edit</button>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="deleteBtn"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {showForm && <CreatePost onClose={() => setShowForm(false)} />}
        </div>
      </div>
    </>
  );
}

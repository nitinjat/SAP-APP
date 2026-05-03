"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";

export default function NewPost() {
  const { quill, quillRef } = useQuill();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("blog");
  const router = useRouter();

  useEffect(() => {
    if (quill) {
      const toolbar = quill.getModule("toolbar");

      toolbar.addHandler("image", () => {
        const input = document.createElement("input");
        input.setAttribute("type", "file");
        input.click();

        input.onchange = async () => {
          const file = input.files[0];

          const formData = new FormData();
          formData.append("file", file);

          const res = await fetch("/api/upload", {
            method: "POST",
            body: formData
          });

          const data = await res.json();

          const range = quill.getSelection();
          quill.insertEmbed(range.index, "image", data.url);
        };
      });
    }
  }, [quill]);

  const save = async () => {
    let imageUrl = "";
    let content = quill ? quill.root.innerHTML : "";

    if (file) {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      imageUrl = data.url;
    }

    await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({
        title,
        content,
        image: imageUrl,
        category
      })
    });

    router.push("/posts");
  };

  return (
    <div className="admin-container">

      <div className="form-card">
        <h2 className="form-title">Create New Post</h2>

        {/* CATEGORY */}
        <div className="form-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="blog">Blog</option>
            <option value="services">Services</option>
            <option value="home">Home</option>
          </select>
        </div>

        {/* TITLE */}
        <div className="form-group">
          <label>Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
          />
        </div>

        {/* EDITOR */}
        <div className="form-group">
          <label>Content</label>
          <div className="editor-box">
            <div ref={quillRef} />
          </div>
        </div>

        {/* IMAGE */}
        <div className="form-group">
          <label>Thumbnail Image</label>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        {/* BUTTON */}
        <button className="primary-btn" onClick={save}>
          Save Post
        </button>

      </div>

    </div>
  );
}
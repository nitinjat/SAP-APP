"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditPost() {
  const router = useRouter();
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [category, setCategory] = useState("blog");


  // ✅ useEffect must be inside component
  useEffect(() => {
    if (!localStorage.getItem("isAdmin")) {
      router.push("/login");
    } else {
      load();
    }
  }, []);

  const load = async () => {
    const res = await fetch(`/api/posts/${id}`);
    const data = await res.json();
    setPost(data);
  };

  const update = async () => {
    await fetch(`/api/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(post)
    });

    alert("Updated!");
    router.push("/posts");
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Post</h2>
      <select
        value={post.category || "blog"}
        onChange={(e) =>
          setPost({ ...post, category: e.target.value })
        }
      >
        <option value="blog">Blog</option>
        <option value="services">Services</option>
        <option value="home">Home</option>
      </select>

      <input
        value={post.title}
        onChange={(e) =>
          setPost({ ...post, title: e.target.value })
        }
      />

      <br /><br />

      <textarea
        value={post.content}
        onChange={(e) =>
          setPost({ ...post, content: e.target.value })
        }
      />

      <br /><br />

      <button onClick={update}>Update</button>
    </div>
  );
}
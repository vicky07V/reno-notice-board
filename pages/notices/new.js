import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function NewNotice() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "General",
    priority: "Normal",
    publishDate: "",
    image: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch("/api/notices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      router.push("/");
    } else {
      alert("Failed to add notice");
    }
  }

  return (
    <main className="container">
      <div className="header">
        <h1>Add Notice</h1>
        <Link className="btn" href="/">Back</Link>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} required />

        <label>Body</label>
        <textarea name="body" value={form.body} onChange={handleChange} required />

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>General</option>
          <option>Exam</option>
          <option>Event</option>
        </select>

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Normal</option>
          <option>Urgent</option>
        </select>

        <label>Publish Date</label>
        <input type="date" name="publishDate" value={form.publishDate} onChange={handleChange} required />

        <label>Image URL Optional</label>
        <input name="image" value={form.image} onChange={handleChange} />

        <button className="btn" type="submit">Save Notice</button>
      </form>
    </main>
  );
}
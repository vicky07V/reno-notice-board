import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;

  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "General",
    priority: "Normal",
    publishDate: "",
    image: "",
  });

  useEffect(() => {
    if (!id) return;

    fetch(`/api/notices/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setForm({
          title: data.title || "",
          body: data.body || "",
          category: data.category || "General",
          priority: data.priority || "Normal",
          publishDate: data.publishDate ? data.publishDate.slice(0, 10) : "",
          image: data.image || "",
        });
      });
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch(`/api/notices/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) router.push("/");
    else alert("Failed to update notice");
  }

  return (
    <main className="container">
      <div className="header">
        <h1>Edit Notice</h1>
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

        <button className="btn" type="submit">Update Notice</button>
      </form>
    </main>
  );
}
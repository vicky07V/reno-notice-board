import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetch("/api/notices")
      .then((res) => res.json())
      .then((data) => setNotices(data));
  }, []);

  async function deleteNotice(id) {
    if (!confirm("Are you sure you want to delete this notice?")) return;

    await fetch(`/api/notices/${id}`, { method: "DELETE" });
    setNotices(notices.filter((notice) => notice.id !== id));
  }

  return (
    <main className="container">
      <div className="header">
        <h1>📢 Reno Notice Board</h1>
        <Link className="btn" href="/notices/new">Add Notice</Link>
      </div>

      {notices.length === 0 ? (
        <p>No notices found.</p>
      ) : (
        <div className="grid">
          {notices.map((notice) => (
            <div className="card" key={notice.id}>
              <h2>{notice.title}</h2>

              {notice.priority === "Urgent" && (
                <span className="badge">Urgent</span>
              )}

              <p>{notice.body}</p>
              <p><b>Category:</b> {notice.category}</p>
              <p><b>Priority:</b> {notice.priority}</p>
              <p><b>Date:</b> {new Date(notice.publishDate).toLocaleDateString()}</p>

              <Link className="btn" href={`/notices/edit/${notice.id}`}>Edit</Link>
              <button className="btn btn-danger" onClick={() => deleteNotice(notice.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./PostQuestion.module.css"; // import your CSS module

function PostQuestion() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1, // Replace with logged-in user ID
          title,
          description,
          tag,
        }),
      });

      if (!res.ok) throw new Error("Failed to post question");

      // Reset form
      setTitle("");
      setDescription("");
      setTag("");

      // Redirect to Home
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error posting question");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Post a New Question</h1>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Question Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Tag (e.g., react, javascript)"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        />

        <textarea
          placeholder="Question Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>

        <button type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post Question"}
        </button>
      </form>
    </div>
  );
}

export default PostQuestion;

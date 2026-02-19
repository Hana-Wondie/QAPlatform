import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import styles from "./PostAnswer.module.css";

function PostAnswer() {
  const { id } = useParams(); // question id
  const navigate = useNavigate();
  const location = useLocation();
  const addAnswer = location.state?.addAnswer; // function from SingleQuestion

  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1, // logged-in user id
          question_id: id,
          description,
        }),
      });

      if (!res.ok) throw new Error("Failed to post answer");

      const newAnswer = await res.json(); // contains id, message, etc.
      newAnswer.description = description; // add description for frontend
      newAnswer.created_at = new Date().toISOString(); // temporary timestamp for instant display

      // add to SingleQuestion answers state
      if (addAnswer) addAnswer(newAnswer);

      setDescription("");
      navigate(`/question/${id}`);
    } catch (err) {
      console.error(err);
      alert("Error posting answer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Post Your Answer</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Write your answer here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post Answer"}
        </button>
      </form>
    </div>
  );
}

export default PostAnswer;

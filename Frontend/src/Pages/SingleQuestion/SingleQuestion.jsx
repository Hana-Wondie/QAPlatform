import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./SingleQuestion.module.css";

function SingleQuestion() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]); // store answers
  const [loading, setLoading] = useState(true);
  const [answersLoading, setAnswersLoading] = useState(true);

  // fetch question
  useEffect(() => {
    fetch(`http://localhost:3000/api/questions/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Question not found");
        return res.json();
      })
      .then((data) => {
        setQuestion(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setQuestion(null);
        setLoading(false);
      });
  }, [id]);

  // fetch answers for this question
  useEffect(() => {
    setAnswersLoading(true);
    fetch(`http://localhost:3000/api/answers/${id}`) // backend route returns all answers for question
      .then((res) => res.json())
      .then((data) => {
        // sort newest first
        setAnswers(
          data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)),
        );
        setAnswersLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setAnswers([]);
        setAnswersLoading(false);
      });
  }, [id]);

  const handlePostAnswer = () => {
    navigate(`/question/${id}/post-answer`, {
      state: { addAnswer: (newAnswer) => setAnswers([newAnswer, ...answers]) },
    });
  };

  if (loading) return <p>Loading question...</p>;
  if (!question) return <p>Question not found!</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{question.title}</h2>
      <p className={styles.description}>{question.description}</p>
      <p className={styles.tag}>{question.tag}</p>

      <button
        className={styles.postBtn}
        onClick={() => navigate(`/question/${id}/post-answer`)}
      >
        Post Answer
      </button>

      <hr style={{ margin: "2rem 0" }} />

      <h3>Answers</h3>
      {answersLoading ? (
        <p>Loading answers...</p>
      ) : answers.length === 0 ? (
        <p>No answers yet.</p>
      ) : (
        answers.map((ans) => (
          <div key={ans.id} className={styles.answerCard}>
            <p>{ans.description}</p>
            <small>
              By User {ans.user_id} on{" "}
              {new Date(ans.created_at).toLocaleString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default SingleQuestion;

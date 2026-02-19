import { useState, useEffect } from "react"; 
import {Link} from "react-router-dom"
import styles from "./Question.module.css";

function Question() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch questions from database
  useEffect(() => {
    fetch("http://localhost:3000/api/questions")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("err", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className={styles.loading}>Loading questions......</p>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link to="/post-question">
          <button className={styles.postBtn}>Post Question</button>
        </Link>
      </div>

      <div className={styles.questionsList}>
        {questions.map((q) => (
          <Link
            to={`/question/${q.id}`}
            key={q.id}
            className={styles.questionCard}
          >
            <div>
              <h2>{q.title}</h2>
              <p>{q.description}</p>
              <p>
                <strong>{q.tag}</strong>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Question;

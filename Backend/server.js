const express = require("express");
const mysql = require("mysql2");
const cors = require("cors")


const app = express();
app.use(express.json());
app.use(cors())
const connection = mysql.createConnection({
  host: "localhost",
  port: 8889,
  user: "root",
  password: "root",
});
connection.connect((err) => {
  if (err) {
    console.log("databse connection error");
  } else {
    console.log("connected to mysql");
  }
  // create databse
  connection.query("CREATE DATABASE IF NOT EXISTS QAPlatform", (err) => {
    if (err) {
      console.log("error when creating databse");
      return
    } 
      console.log("databse created");
    
    connection.query("USE QAPlatform", (err) => {
      if (err) throw err;
      console.log("using QAPlatform database");

      const usersTable = `
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          fname VARCHAR(100) NOT NULL,
          lname VARCHAR(100) NOT NULL,
          email VARCHAR(150) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `;
      connection.query(usersTable, (err) => {
        if (err) throw err;
        console.log("user table created");
      });

      const questionsTable = `
        CREATE TABLE IF NOT EXISTS questions (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT,
          title VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          tag VARCHAR(100),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `;

      connection.query(questionsTable, (err) => {
        if (err) throw err;
        console.log("question table created");
      });
      const answersTable = `
        CREATE TABLE IF NOT EXISTS answers (
          id INT AUTO_INCREMENT PRIMARY KEY,
          question_id INT,
          user_id INT,
          description TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `;
      connection.query(answersTable, (err) => {
        if (err) throw err;
        console.log("answer table created");
      });
    });
  });
});

app.get("/", (req, res) => {
    res.send("QAPlatform running")
})
app.listen(3000, (err) => {
    if(err) throw err
    console.log("server running on port 3000");
})


// routes for getting all questions
app.get("/api/questions", (req, res) => {
    const query = `SELECT q.id, q.title, q.description, q.tag, u.fname, u.lname FROM questions q JOIN users u ON q.user_id = u.id ORDER BY q.created_at DESC`;

    connection.query(query, (err, results) => {
if(err) {
    console.log(err);
    return res.status(500).json({message:"database error"})
}
res.json(results)
    })
})
// routes to post question

app.post("/api/question", (req, res) => {
    const {user_id, title, description, tag} = req.body;
    if(!user_id || !title || !description) {
        return res.json({message: "missing required filed"})
    }
    const insertQuery = `INSERT INTO questions (user_id, title, description, tag) VALUES (?, ?, ?, ?)`;
    connection.query(
      insertQuery,
      [user_id, title, description, tag],
      (err, result) => {
        if (err) {
          console.log(err);
          return res.json({ message: "database error" });
        }
        res.json({
          message: "Question posted successfully",
        });
      },
    );
})

// Get a single question by ID
app.get("/api/questions/:id", (req, res) => {
  const questionId = req.params.id;

  const query = "SELECT * FROM questions WHERE id = ?";
  connection.query(query, [questionId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "Question not found" });

    // Return the first (and only) row
    res.json(results[0]);
  });
});


// post answer route

app.post("/api/answers", (req, res) => {
  const { user_id, question_id, description } = req.body;

  const query = `INSERT INTO answers (user_id, question_id, description) VALUES (?, ?, ?)`;

  connection.query(
    query,
    [user_id, question_id, description],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, message: "Answer posted successfully" });
    },
  );
});


// Get all answers for a question
app.get("/api/answers/:question_id", (req, res) => {
  const { question_id } = req.params;
  const query = `SELECT * FROM answers WHERE question_id = ? ORDER BY created_at DESC`;
  connection.query(query, [question_id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

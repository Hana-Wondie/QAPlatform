import { Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import PostQuestion from "./componets/PostQuestions/PostQuestion";
import Question from "./componets/Question/Question";
import SingleQuestion from "./Pages/SingleQuestion/SingleQuestion";
import PostAnswer from "./Pages/PostAnswer/PostAnswer";



function App() {
  return (
    <Routes>
      {/* Layout route */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Question/>} />
        <Route path="post-question" element={<PostQuestion/>}/>
        <Route path="question/:id" element={<SingleQuestion/>}/>
        <Route path="question/:id/post-answer" element={<PostAnswer/>}/>
      </Route>
    </Routes>
  );
}

export default App;

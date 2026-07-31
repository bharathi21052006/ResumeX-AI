import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ResumeBuilder from "./pages/ResumeBuilder";
import Templates from "./pages/Templates";

import JobMatcher from "./components/JobMatcher";
import CoverLetter from "./components/CoverLetter";

import PublicResumeView from "./pages/PublicResumeView";


function App() {

  return (

    <Routes>

      {/* Home Page */}
      <Route
        path="/"
        element={<Home />}
      />


      {/* Resume Builder */}
      <Route
        path="/resume-builder"
        element={<ResumeBuilder />}
      />


      {/* Templates */}
      <Route
        path="/templates"
        element={<Templates />}
      />


      {/* AI Job Matcher */}
      <Route
        path="/job-match"
        element={<JobMatcher />}
      />


      {/* AI Cover Letter */}
      <Route
        path="/cover-letter"
        element={<CoverLetter />}
      />


      {/* Public Resume Share */}
      <Route
        path="/resume/:id"
        element={<PublicResumeView />}
      />


    </Routes>

  );

}


export default App;
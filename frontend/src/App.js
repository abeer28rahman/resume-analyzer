
import "./App.css";
import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!file || !jobDescription) {
      alert("Please upload resume and add job description");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("job_description", jobDescription);

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:8000/analyze-resume",
        formData
      );

      setResult(res.data.analysis);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      alert("Error connecting to backend");
    }
  };

  return (
  <div className="container">
    <h1 className="title">🧠 AI Resume Analyzer</h1>

    <div className="card">
      <input
        type="file"
        className="file-input"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <textarea
        className="textarea"
        placeholder="Paste Job Description here..."
        rows="5"
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <button className="button" onClick={handleAnalyze}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>
    </div>

    {result && (
      <div className="result">
        <h2>Analysis Result</h2>
        <pre>{result}</pre>
      </div>
    )}
  </div>
);}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial",
    padding: "20px"
  },
  card: {
    width: "60%",
    margin: "auto",
    padding: "20px",
    boxShadow: "0px 0px 10px lightgray",
    borderRadius: "10px"
  },
  textarea: {
    width: "100%",
    marginTop: "10px",
    padding: "10px"
  },
  button: {
    marginTop: "10px",
    padding: "10px 20px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  resultBox: {
    marginTop: "20px",
    width: "60%",
    margin: "auto",
    textAlign: "left",
    backgroundColor: "#f4f4f4",
    padding: "15px",
    borderRadius: "10px"
  }
};

export default App;
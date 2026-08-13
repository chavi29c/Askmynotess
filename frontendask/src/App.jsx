import { useState } from "react";
import "./App.css";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle PDF file selection
  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (file.type !== "application/pdf") {
      alert("Please select a PDF file.");
      return;
    }

    setSelectedFile(file);
  }

  // Send question to FastAPI backend
  async function handleSubmit(event) {
    event.preventDefault();

    if (!question.trim()) {
      alert("Please enter your question.");
      return;
    }

    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      setAnswer(data.answer);
    } catch (error) {
      console.error(error);
      setAnswer("Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="container">

        {/* Heading */}
        <h1>AskMyNotes</h1>

        <p className="subtitle">
          Chat with your PDF notes using AI-powered
          <br />
          retrieval.
        </p>

        {/* Upload Section */}
        <div className="section">
          <label className="section-title">
            Upload your notes (PDF)
          </label>

          <div className="file-row">
            <label className="choose-button">
              Choose file

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
              />
            </label>

            <span className="file-name">
              {selectedFile
                ? selectedFile.name
                : "No file chosen"}
            </span>
          </div>

          <p className="file-status">
            {selectedFile
              ? `Selected: ${selectedFile.name}`
              : "No file uploaded yet."}
          </p>
        </div>

        {/* Question Section */}
        <form onSubmit={handleSubmit}>

          <div className="section question-section">

            <label className="section-title">
              Your question
            </label>

            <textarea
              value={question}
              onChange={(event) =>
                setQuestion(event.target.value)
              }
              placeholder="What do my notes say about..."
            />

            <div className="submit-container">
              <button
                type="submit"
                disabled={loading}
              >
                {loading ? "Thinking..." : "Submit"}
              </button>
            </div>

          </div>

        </form>

        {/* Answer Section */}
        <div className="answer-section">

          <label className="section-title">
            Answer
          </label>

          <div className="answer-box">
            {answer || "Your answer will appear here..."}
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
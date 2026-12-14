
import { useState } from "react";
import "./App.css";

function App() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {

    if (question.trim() === "") {
        alert("Please enter a question");
        return;
    }

    setLoading(true);
    setAnswer("");

    try {

        const response = await fetch(
            "http://localhost:5000/api/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: question
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        setAnswer(data.answer);

    } catch (error) {

        console.log(error);
        setAnswer("Something went wrong: " + error.message);

    } finally {
        setLoading(false);
    }
}

  return (
    <div className="container">

      <h1>🏏 Open To Ask About Cricket</h1>

      <h2>Welcome to Cricket Aspirants</h2>

      <p>Enter Prompt Here:</p>

      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask anything about cricket..."
      />

      <button onClick={handleSend} disabled={loading}>
        {loading ? "Thinking..." : "Send"}
      </button>

      <div className="response">

        <h3>AI Response:</h3>

        {loading && <p>Generating response...</p>}

        <p>{answer}</p>

      </div>

    </div>
  );
}

export default App;

import { useState } from "react";
import axios from "axios";

const App = () => {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!question) return alert("Enter question");

    setLoading(true);
    setResponse("");

    try {
      const res = await axios.post("http://localhost:8080/api/qna/ask", {
        question: question,
      });

      setResponse(res.data);
    } catch (error) {
      console.error(error);
      setResponse("Error fetching response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Ask a Question</h2>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter your question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={styles.input}
      />

      {/* Button */}
      <button onClick={handleSubmit} style={styles.button}>
        {loading ? "Loading..." : "Submit"}
      </button>

      {/* Response Box */}
      {response && (
        <div style={styles.responseBox}>
          <h3>Response</h3>
          <div style={styles.answer}>
            {response?.candidates?.[0]?.content?.parts?.[0]?.text}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    width: "700px",
    margin: "50px auto",
    fontFamily: "Arial",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    padding: "8px 15px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  responseBox: {
    marginTop: "30px",
  },
  answer: {
    marginTop: "10px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    backgroundColor: "#f9f9f9",
  },
};

export default App;

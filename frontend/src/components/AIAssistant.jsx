import { useState } from "react";
import API from "../services/api";

const AIAssistant = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const handleParse = async () => {
    if (!text.trim()) {
      alert("Please enter interaction details");
      return;
    }

    try {
      const res = await API.post("/ai/parse", {
        text,
      });

      setResult(res.data);
    } catch (error) {
      console.log(error);
      alert("AI parsing failed");
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);
    };

    recognition.onerror = () => {
      alert("Voice recognition failed");
    };
  };

  return (
    <div className="card">
      <h2>AI Assistant</h2>

      <textarea
        placeholder="Describe interaction..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleVoiceInput}>
        🎤 Voice Input
      </button>

      <br /><br />

      <button onClick={handleParse}>
        Auto Fill
      </button>

      {result && (
        <div className="result-box">
          <h3>AI Extracted Details</h3>

          <p><b>Doctor:</b> {result.doctor}</p>
          <p><b>Topic:</b> {result.topics_discussed}</p>
          <p><b>Sentiment:</b> {result.sentiment}</p>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
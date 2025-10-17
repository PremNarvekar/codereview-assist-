import { useState, useEffect } from "react";
import "./App.css";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function App() {
  const [code, setCode] = useState(`console.log("Hello Prem 👋");`);
  const [review, setReview] = useState(""); // to store AI review

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  async function reviewCode() {
    try {
      const response = await axios.post(
        "http://localhost:3000/ai/get-review",
        { code }
      );
      setReview(response.data); // update review from backend
    } catch (error) {
      console.error("Error fetching review:", error);
      setReview("⚠️ Failed to get review. Check backend.");
    }
  }

  return (
    <>
      <main className="h-screen flex bg-black/80 p-4 gap-3">

        {/* Left Section: Editor + Button */}
        <section className="w-1/2 bg-gray-900/50 rounded-2xl border-white border-2 flex flex-col p-4">
          
          {/* Editor fills most of the space */}
          <div className="flex-1 overflow-auto">
            <Editor
              value={code}
              onValueChange={(newCode) => setCode(newCode)}
              highlight={(code) =>
                Prism.highlight(code, Prism.languages.javascript, "javascript")
              }
              padding={12}
              style={{
                fontFamily: '"Fira Code", "Fira Mono", monospace',
                fontSize: 14,
                color: "#fff",
                backgroundColor: "#1e1e1e",
                borderRadius: "0.5rem",
                minHeight: "100%",
                width: "100%",
              }}
            />
          </div>

          {/* Button at the bottom */}
          <div className="flex justify-end mt-4">
            <button
              onClick={reviewCode}
              className="h-10 bg-blue-500 w-24 rounded-[0.3rem] hover:bg-blue-500/80 cursor-pointer select-none"
            >
              Review
            </button>
          </div>

        </section>

        {/* Right Section: Markdown review */}
        <section className="w-1/2 bg-gray-900/80 text-white flex flex-col rounded-2xl border-white border-2 p-4 overflow-auto">
          <h2 className="text-xl mb-4">Code Review </h2>
          <div className="prose prose-invert overflow-auto">
            {review ? (
              <ReactMarkdown>{review}</ReactMarkdown>
            ) : (
              <p className="text-gray-400">Click "Review" to get AI feedback.</p>
            )}
          </div>
        </section>

      </main>
    </>
  );
}

export default App;

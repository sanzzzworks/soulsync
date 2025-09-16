// "use client";

// import { useState } from "react";

// export default function PromptPage() {
//   const [input, setInput] = useState("");
//   const [reply, setReply] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setReply("");

//     try {
//       const res = await fetch("/api/prompt", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ userPrompt: input }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setReply(data.reply);
//       } else {
//         setError(data.error || "Something went wrong.");
//       }
//     } catch (err) {
//       setError("Failed to connect to server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="flex flex-col items-center justify-center h-[80vh] text-center">
//       <h2 className="text-4xl font-bold text-blue-600 mb-6">
//         Hi Buddy...Share whats in your mind
//       </h2>
//       <form onSubmit={handleSubmit} className="w-full max-w-md">
//         <textarea
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Type your thoughts here..."
//           className="w-full h-40 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
//         />
//         <button
//           type="submit"
//           disabled={loading}
//           className="mt-4 w-full px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition disabled:opacity-50"
//         >
//           {loading ? "Thinking..." : "Submit"}
//         </button>
//       </form>

//       {/* Error message */}
//       {error && (
//         <div className="mt-6 text-red-600 font-medium">{error}</div>
//       )}

//       {/* Gemini's reply */}
//       {reply && !error && (
//         <div className="mt-8 w-full max-w-xl text-left bg-gray-100 border border-gray-300 rounded-xl p-6 shadow">
//           <h3 className="text-lg font-semibold text-blue-600 mb-2">
//             SoulSync’s Response:
//           </h3>
//           <p className="text-gray-700 whitespace-pre-line">{reply}</p>
//         </div>
//       )}
//     </section>
//   );
// }

"use client";

import { useState } from "react";

export default function PromptPage() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setReply("");

    try {
      const res = await fetch("/api/prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userPrompt: input }),
      });

      const data = await res.json();

      if (res.ok) {
        setReply(data.reply);
        setInput(""); // ✅ Clear textbox after success
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Failed to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center h-[80vh] text-center">
      <h2 className="text-4xl font-bold text-blue-600 mb-6">
        Hi Buddy...Share whats in your mind
      </h2>
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your thoughts here..."
          className="w-full h-40 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Submit"}
        </button>
      </form>

      {/* Error message */}
      {error && <div className="mt-6 text-red-600 font-medium">{error}</div>}

      {/* Gemini's reply */}
      {reply && !error && (
        <div className="mt-8 w-full max-w-xl text-left bg-gray-100 border border-gray-300 rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold text-blue-600 mb-2">
            SoulSync’s Response:
          </h3>
          <p className="text-gray-700 whitespace-pre-line">{reply}</p>
        </div>
      )}
    </section>
  );
}

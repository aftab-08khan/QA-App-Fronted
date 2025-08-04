"use client";

import { useState } from "react";
import axios from "axios";
import LightRays from "./components/LightRays";
import GradientText from "./components/GradiantText";

export default function Home() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 5MB

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResponse(null);
    setLoading(true);

    if (!file) {
      setError("Please select a file");
      setLoading(false);
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("File size exceeds 5MB limit");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("question", question);

    try {
      const res = await axios.post(
        "http://localhost:8000/upload_and_ask/",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          timeout: 180000, // Increased to 180 seconds
        }
      );
      setResponse(res.data);
    } catch (err) {
      setError(
        err.code === "ECONNABORTED"
          ? "Request timed out. Try a smaller file or simpler question."
          : err.response?.data?.detail || "An error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl p-8 border border-gray-700">
          <GradientText
            colors={["#3b82f6", "#93c5fd", "#ffffff"]}
            animationSpeed={2}
            showBorder={false}
            className="text-5xl font-bold text-center"
            style={{ borderRadius: "0" }}
          >
            Document Q&A
          </GradientText>

          <div className="grid grid-cols-1 md:grid-cols-2 mt-6 gap-6">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="file"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Upload Document (PDF, TXT, DOCX)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="file"
                    accept=".pdf,.txt,.docx"
                    onChange={(e) => setFile(e.target.files[0])}
                    required
                    className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-500 file:transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="question"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Ask a Question
                </label>
                <input
                  type="text"
                  id="question"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  required
                  placeholder="e.g., What are components in React?"
                  className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400"
                />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading || !file || !question}
                className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </div>

            {(error || response) && (
              <div className="space-y-6">
                {error && (
                  <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-100">
                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Error
                    </h3>
                    <p>{error}</p>
                  </div>
                )}

                {response && (
                  <div className="p-6 bg-gray-700/50 border border-gray-600 rounded-lg space-y-4">
                    <h3 className="text-xl font-semibold text-gray-100 flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-blue-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Answer
                    </h3>

                    <div className="space-y-2">
                      <strong className="text-gray-300 flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Question:
                      </strong>
                      <p className="text-gray-300 pl-5">{response.question}</p>
                    </div>

                    <div className="space-y-2">
                      <strong className="text-gray-300 flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Answer:
                      </strong>
                      <p className="p-4 bg-gray-700 rounded text-gray-300">
                        {response.full_answer || "No detailed answer available"}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <strong className="text-gray-300 flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        Extracted Answer:
                      </strong>
                      <p className="text-gray-300 pl-5">
                        {response.answer || "No answer available"}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <strong className="text-gray-300">Confidence:</strong>
                      <span className="text-sm font-medium text-gray-300">
                        {(response.confidence * 100).toFixed(2)}%
                      </span>
                      <div className="flex-1 h-2 bg-gray-600 rounded-full overflow-hidden">
                        <div
                          className="h-full transition-all duration-300"
                          style={{
                            width: `${(response.confidence * 100).toFixed(0)}%`,
                            backgroundColor:
                              response.confidence > 0.7
                                ? "#10b981"
                                : response.confidence > 0.4
                                ? "#f59e0b"
                                : "#ef4444",
                          }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <strong className="text-gray-300 flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                          />
                        </svg>
                        Context:
                      </strong>
                      <p className="p-4 bg-gray-700 rounded text-gray-300 max-h-64 overflow-y-auto">
                        {response.context || "No context available"}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <strong className="text-gray-300 flex items-center gap-1">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        Filename:
                      </strong>
                      <p className="text-gray-300 pl-5">{response.filename}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import {
  FaCheckCircle,
  FaTimesCircle,
  FaRobot,
  FaBrain,
  FaChartLine,
  FaCloudUploadAlt,
  FaCode,
  FaAward,
  FaUserTie,
  FaShieldAlt,
} from "react-icons/fa";

const DashboardPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [result, setResult] = useState<any>(null);

  // =====================================================
  // FILE CHANGE
  // =====================================================

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // =====================================================
  // ANALYZE RESUME
  // =====================================================

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Please upload resume");
      return;
    }

    try {
      setIsAnalyzing(true);

      const formData = new FormData();

      formData.append("resume", selectedFile);

      const response = await axios.post(
        "http://localhost:5000/analyze_resume",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.log(error);
      alert("Backend Error");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">
      {/* ===================================================== */}
      {/* HEADER */}
      {/* ===================================================== */}

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row justify-between items-center mb-12"
      >
        <div>
          <h1 className="text-5xl font-bold text-gray-800">
            Resume Analyzer
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Smart AI Resume Screening Dashboard
          </p>
        </div>

        <div className="bg-white shadow-lg px-6 py-4 rounded-2xl mt-6 md:mt-0">
          <p className="text-gray-700 font-semibold">
            AI Dashboard
          </p>
        </div>
      </motion.div>

      {/* ===================================================== */}
      {/* UPLOAD SECTION */}
      {/* ===================================================== */}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl shadow-xl p-10 border border-gray-200"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-blue-100 p-4 rounded-2xl">
            <FaCloudUploadAlt className="text-4xl text-blue-600" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Upload Resume
            </h2>

            <p className="text-gray-500 mt-1">
              Upload resume for AI-based analysis
            </p>
          </div>
        </div>

        <div className="border-2 border-dashed border-gray-300 rounded-3xl p-10 text-center bg-gray-50">
          <input
            type="file"
            onChange={handleFileChange}
            className="mb-6 block w-full text-gray-700"
          />

          {selectedFile && (
            <p className="text-blue-600 font-medium mb-6">
              {selectedFile.name}
            </p>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAnalyze}
            className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white px-10 py-4 rounded-2xl font-bold shadow-lg"
          >
            {isAnalyzing ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing...
              </div>
            ) : (
              "Analyze Resume"
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* ===================================================== */}
      {/* RESULTS */}
      {/* ===================================================== */}

      {result && (
        <div className="mt-12">
          {/* ===================================================== */}
          {/* PROFILE CARD */}
          {/* ===================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl shadow-xl p-10 border border-gray-200"
          >
            <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
              <div>
                <h1 className="text-4xl font-bold text-gray-800">
                  {result.candidate_name}
                </h1>

                <p className="text-gray-500 mt-2 text-lg">
                  {result.email}
                </p>

                <div className="flex items-center gap-4 mt-6">
                  {result.isSelected ? (
                    <FaCheckCircle className="text-green-500 text-4xl" />
                  ) : (
                    <FaTimesCircle className="text-red-500 text-4xl" />
                  )}

                  <span
                    className={`text-2xl font-bold ${
                      result.isSelected
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {result.status}
                  </span>
                </div>
              </div>

              {/* SCORE */}

              <motion.div
                animate={{
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="w-52 h-52 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl"
              >
                <div className="text-center">
                  <h1 className="text-6xl font-bold">
                    {result.resume_score}
                  </h1>

                  <p className="mt-2 text-lg">
                    Resume Score
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ===================================================== */}
          {/* SCORE CARDS */}
          {/* ===================================================== */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
            {[
              {
                title: "ATS Score",
                value: result.ats_compatibility,
                icon: <FaRobot />,
              },

              {
                title: "Skill Match",
                value: result.skill_match,
                icon: <FaCode />,
              },

              {
                title: "Experience",
                value: result.experience_score,
                icon: <FaUserTie />,
              },

              {
                title: "Communication",
                value: result.communication_score,
                icon: <FaBrain />,
              },
            ].map((card, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                }}
                className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200"
              >
                <div className="bg-blue-100 w-fit p-4 rounded-2xl text-blue-600 text-3xl mb-5">
                  {card.icon}
                </div>

                <h3 className="text-xl font-semibold text-gray-700">
                  {card.title}
                </h3>

                <p className="text-5xl font-bold text-gray-800 mt-5">
                  {card.value}%
                </p>
              </motion.div>
            ))}
          </div>

          {/* ===================================================== */}
          {/* AI SUMMARY */}
          {/* ===================================================== */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-white rounded-3xl shadow-lg p-10 border border-gray-200 mt-10"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              AI Resume Summary
            </h2>

            <p className="text-gray-600 text-lg leading-9 whitespace-pre-line">
              {result.ai_summary}
            </p>
          </motion.div>

          {/* ===================================================== */}
          {/* SKILLS */}
          {/* ===================================================== */}

          <div className="grid md:grid-cols-2 gap-8 mt-10">
            {/* DETECTED */}

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                Skills Detected
              </h2>

              <div className="flex flex-wrap gap-4">
                {result.skills_detected?.map(
                  (skill: string, index: number) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.08 }}
                      className="bg-blue-100 text-blue-700 px-5 py-3 rounded-2xl font-medium"
                    >
                      {skill}
                    </motion.div>
                  )
                )}
              </div>
            </div>

            {/* MISSING */}

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                Missing Skills
              </h2>

              <div className="flex flex-wrap gap-4">
                {result.skills_missing?.map(
                  (skill: string, index: number) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.08 }}
                      className="bg-red-100 text-red-600 px-5 py-3 rounded-2xl font-medium"
                    >
                      {skill}
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* ===================================================== */}
          {/* ETHICAL AI */}
          {/* ===================================================== */}

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              {
                title: "Utilitarian",
                value: result.ethical_scores?.utilitarian,
                icon: <FaChartLine />,
              },

              {
                title: "Fairness",
                value: result.ethical_scores?.fairness,
                icon: <FaShieldAlt />,
              },

              {
                title: "Bias Free",
                value: result.ethical_scores?.bias_score,
                icon: <FaAward />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.04 }}
                className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200"
              >
                <div className="bg-purple-100 w-fit p-4 rounded-2xl text-purple-600 text-4xl mb-6">
                  {item.icon}
                </div>

                <h2 className="text-2xl font-bold text-gray-800">
                  {item.title}
                </h2>

                <p className="text-6xl font-bold text-gray-800 mt-6">
                  {item.value}%
                </p>
              </motion.div>
            ))}
          </div>

          {/* ===================================================== */}
          {/* SUGGESTIONS */}
          {/* ===================================================== */}

          <div className="bg-white rounded-3xl shadow-lg p-10 border border-gray-200 mt-10 mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Resume Suggestions
            </h2>

            <div className="space-y-5">
              {result.suggestions?.map(
                (item: string, index: number) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 10 }}
                    className="bg-gray-100 p-5 rounded-2xl text-lg text-gray-700"
                  >
                    • {item}
                  </motion.div>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Landing() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl text-center p-8"
      >
        {/* MAIN HEADING */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Research Assistant
        </h1>

        {/* SHORT ONE-LINE VALUE */}
        <p className="mt-4 text-lg text-gray-600">
          Read, understand, and organize research papers faster with AI assistance.
        </p>

        {/* TARGET AUDIENCE (YOU ASKED FOR THIS EXPLICITLY) */}
        <div className="mt-6 bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500 uppercase tracking-wide">
            Built for
          </p>
          <p className="mt-2 text-gray-700">
            🎓 Students · 📚 Researchers · 👨‍🏫 Academics · 🧠 Curious Learners
          </p>
        </div>

        {/* HOW TO USE – SHORT GUIDE */}
        {/* <div className="mt-6 text-left bg-indigo-50 p-4 rounded-xl">
          <h2 className="font-semibold text-indigo-700 mb-2">
            How it works
          </h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-1">
            <li>Upload a research paper (PDF)</li>
            <li>Ask questions or get summaries using AI</li>
            <li>Save notes and discuss with others</li>
          </ol>
        </div> */}

        {/* CTA BUTTON */}
        <div className="mt-8">
          <Link to="/dashboard">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
              Get Started
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default Landing;

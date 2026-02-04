import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6"
      >
        Dashboard
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
         {/* UPLOAD & ANALYZE PAPER (NEW FEATURE YOU ASKED) */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-xl font-semibold">Upload Paper</h2>
          <p className="text-gray-600 mt-2">
            Upload a research paper to get summary, key points & explanations.
          </p>
          <Link to="/upload">
            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">
              Upload & Analyze
            </button>
          </Link>
        </motion.div>


        {/* ASK AI */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-xl font-semibold">Ask AI</h2>
          <p className="text-gray-600 mt-2">
            Ask questions about your research paper.
          </p>
          <Link to="/chat">
            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">
              Go to Chat
            </button>
          </Link>
        </motion.div>

        {/* NOTES */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-xl font-semibold">My Notes</h2>
          <p className="text-gray-600 mt-2">
            View saved summaries and insights.
          </p>
          <Link to="/notes">
            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">
              View Notes
            </button>
          </Link>
        </motion.div>

     

        {/* DISCUSSION PANEL */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-xl font-semibold">Discussion Panel</h2>
          <p className="text-gray-600 mt-2">
            Discuss research papers with other users.
          </p>
          <Link to="/discussion">
            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">
              Join Discussion
            </button>
          </Link>
        </motion.div>

        {/* USER GUIDE */}
<motion.div
  whileHover={{ scale: 1.03 }}
  className="bg-white p-6 rounded-xl shadow"
>
  <h2 className="text-xl font-semibold">User Guide</h2>

  <p className="text-gray-600 mt-2">
    Learn how to use all features of the Research Assistant.
  </p>

  <Link to="/guide">
    <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">
      View Guide
    </button>
  </Link>
</motion.div>


        {/* SETTINGS */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <h2 className="text-xl font-semibold">Settings</h2>
          <p className="text-gray-600 mt-2">
            Manage theme and assistant preferences.
          </p>
          <Link to="/settings">
            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">
              Open Settings
            </button>
          </Link>
        </motion.div>

      </div>
    </div>
  );
}

export default Dashboard;

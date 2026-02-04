function UserGuide() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">User Guide</h1>

      <div className="bg-white p-6 rounded-xl shadow space-y-4 text-gray-700">
        <p>
          Welcome to the Research Assistant. Follow the steps below to use the
          platform effectively.
        </p>

        <ol className="list-decimal list-inside space-y-2">
          <li>
            <b>Upload Research Paper:</b> Upload a PDF to extract summaries and
            key insights.
          </li>
          <li>
            <b>Ask AI:</b> Use the chat section to ask questions related to the
            paper.
          </li>
          <li>
            <b>Save Notes:</b> Store important summaries and points for later.
          </li>
          <li>
            <b>Dashboard:</b> Quickly access all features from one place.
          </li>
          <li>
            <b>Discussions:</b> Collaborate and discuss with others.
          </li>
        </ol>
      </div>
    </div>
  );
}

export default UserGuide;


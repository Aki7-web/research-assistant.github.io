function Notes() {
  const notes = [
    "Summary of Research Paper 1",
    "Important insight about AI models",
    "Key formula from lecture notes",
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">My Notes</h1>

      <div className="space-y-4">
        {notes.map((note, index) => (
          <div key={index} className="bg-white p-4 rounded shadow">
            {note}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notes;

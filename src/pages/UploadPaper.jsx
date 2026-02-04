export default function UploadPaper() {
  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">
        Upload Research Paper
      </h1>

      <input
        type="file"
        className="mb-4"
      />

      <div className="border p-4 rounded">
        <h2 className="font-semibold mb-2">
          Analysis Output
        </h2>
        <p className="text-gray-500">
          Summary, key points, and insights will appear here.
        </p>
      </div>
    </div>
  );
}

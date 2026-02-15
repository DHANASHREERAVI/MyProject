import { useState } from "react";

export default function UploadForm() {
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(file ? `Uploading: ${file.name}` : "No file selected");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Upload Certificate</h3>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="block w-full mb-4 text-sm text-gray-600"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Upload
      </button>
    </form>
  );
}

"use client";
import { useState } from "react";

export default function ImageUploader() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select an image first!");

    console.log("Reached");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("prompt", "Make this Ghibli art style image");

    setLoading(true);
    try {
      const res = await fetch("/api/ghibli", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        setOutput(data.imageUrl);
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 border border-gray-200 rounded-2xl shadow-lg max-w-md mx-auto bg-white transition-all duration-300 hover:shadow-xl">
      <h2 className="text-2xl font-semibold text-gray-800">Upload an Image</h2>

      <label className="w-full flex flex-col items-center px-4 py-6 bg-blue-50 text-blue-700 rounded-xl cursor-pointer border border-blue-200 hover:bg-blue-100 transition-all">
        <span className="font-medium">Choose a file</span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {preview && (
        <img
          src={preview}
          alt="preview"
          className="w-72 h-72 object-cover rounded-xl shadow-md border border-gray-100"
        />
      )}

      <button
        onClick={handleUpload}
        disabled={loading}
        className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
      >
        {loading ? "Generating..." : "Convert to Ghibli Style"}
      </button>

      {output && (
        <a
          href={Array.isArray(output) ? output[0] : output}
          download="ghibli_output.jpg"
          className="text-blue-600 font-medium underline mt-3 hover:text-blue-800 transition-colors"
        >
          Download Image
        </a>
      )}
    </div>
  );
}

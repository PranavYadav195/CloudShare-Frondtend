import React from "react";
import { UploadCloud, X } from "lucide-react";

function UploadBox({
  files,
  onFileChange,
  onUpload,
  uploading,
  onRemoveFile,
  remainingCredits,
  isUploadDisabled,
}) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
      {/* Upload input area */}
      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition">
        <input
          id="fileUpload"
          type="file"
          multiple
          onChange={onFileChange}
          className="hidden"
        />
        <label
          htmlFor="fileUpload"
          className="cursor-pointer flex flex-col items-center justify-center"
        >
          <UploadCloud className="text-blue-500 mb-3" size={40} />
          <p className="text-gray-700 font-medium">
            Drag & drop files here, or{" "}
            <span className="text-blue-600 underline">browse</span>
          </p>
          <p className="text-sm text-gray-500 mt-1">
            You have <span className="font-semibold">{remainingCredits}</span>{" "}
            credits left
          </p>
        </label>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="mt-6">
          <h3 className="text-gray-700 font-semibold mb-2">
            Selected Files ({files.length})
          </h3>
          <ul className="space-y-2">
            {files.map((file, i) => (
              <li
                key={i}
                className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg border"
              >
                <span className="truncate text-gray-800">{file.name}</span>
                <button
                  onClick={() => onRemoveFile(i)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={18} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Upload button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={onUpload}
          disabled={isUploadDisabled || uploading}
          className={`px-5 py-2 rounded-lg flex items-center gap-2 text-white font-medium transition ${
            uploading
              ? "bg-blue-400 cursor-not-allowed"
              : isUploadDisabled
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          <UploadCloud size={18} />
          {uploading ? "Uploading..." : "Upload Files"}
        </button>
      </div>
    </div>
  );
}

export default UploadBox;

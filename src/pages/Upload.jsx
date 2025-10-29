import React, { useContext, useState } from 'react';
import DashboradLayout from '../layout/DashboradLayout';
import { useAuth } from '@clerk/clerk-react';
import { UserCreditsContext } from '../context/UserCreditsContext';
import { AlertCircle } from 'lucide-react';
import axios from 'axios';
import { apiEndPoints } from '../Util';
import toast from 'react-hot-toast';
import UploadBox from '../components/UploadBox'; // make sure this component exists

function Upload() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const { getToken } = useAuth();
  const { credits, setCredits } = useContext(UserCreditsContext);

  const MAX_FILES = 5;

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    if (files.length + selectedFiles.length > MAX_FILES) {
      setMessage(`You can only upload a maximum of ${MAX_FILES} files at once`);
      setMessageType('error');
      return;
    }

    // Add the new files to the existing ones
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
    setMessage('');
    setMessageType('');
  };

  const handleRemoveFile = (index) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    setMessage('');
    setMessageType('');
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      setMessage('Please select at least one file to upload');
      setMessageType('error');
      return;
    }

    if (files.length > MAX_FILES) {
      setMessage(`You can only upload a maximum of ${MAX_FILES} files at once`);
      setMessageType('error');
      return;
    }

    setUploading(true);
    setMessage('Uploading files...');
    setMessageType('info');

    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    try {
      const token = await getToken();
      const response = await axios.post(apiEndPoints.UPLOAD_FILE, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

             setCredits(response.data.remainingCredits);


      setMessage('Files uploaded successfully');
      setMessageType('success');
      setFiles([]);
    } catch (error) {
      console.error('Error uploading files:', error);
      toast.error('Error uploading the files');
      setMessage('Error uploading the files');
      setMessageType('error');
    } finally {
      // ✅ Always reset the uploading state
      setUploading(false);
    }
  };

  const isUploadDisabled =
    files.length === 0 ||
    files.length > MAX_FILES ||
    credits <= 0 ||
    files.length > credits;

  return (
    <DashboradLayout activemenu="Upload">
      <div className="p-6">
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
              messageType === 'error'
                ? 'bg-red-50 text-red-700'
                : messageType === 'success'
                ? 'bg-green-50 text-green-700'
                : 'bg-blue-50 text-blue-700'
            }`}
          >
            {messageType === 'error' && <AlertCircle size={20} />}
            {message}
          </div>
        )}

        <UploadBox
          files={files}
          onFileChange={handleFileChange}
          onUpload={handleUpload}
          uploading={uploading}
          onRemoveFile={handleRemoveFile}
          remainingCredits={credits}
          isUploadDisabled={isUploadDisabled}
        />
      </div>
    </DashboradLayout>
  );
}

export default Upload;

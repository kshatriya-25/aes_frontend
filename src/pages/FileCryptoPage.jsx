import React, { useState, useRef } from 'react';
import { processFile } from '@/api/cryptoService'; // Import our new service

export function FileCryptoPage() {
  const [mode, setMode] = useState('encrypt');
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [downloadLink, setDownloadLink] = useState(null);
  
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setSuccess('');
    setError('');
    setDownloadLink(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !password) {
      setError('Please select a file and enter a password.');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');
    setDownloadLink(null);

    try {
      const { blob, filename } = await processFile({ file, password, mode });
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename || 'processed-file');
      
      setDownloadLink(link); // Store the link element
      setSuccess(`File processed successfully! Your download "${filename}" is ready.`);

    } catch (err) {
      // Axios puts error details in err.response. For blobs, we need to read it
      if (err.response && err.response.data instanceof Blob) {
        const errorText = await err.response.data.text();
        const errorJson = JSON.parse(errorText);
        setError(errorJson.detail || 'An unknown error occurred.');
      } else {
        setError(err.message || 'An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPassword('');
    setError('');
    setSuccess('');
    setDownloadLink(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  const isEncrypt = mode === 'encrypt';

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 border border-cyan-500/30 rounded-xl shadow-[0_0_30px_rgba(0,255,255,0.2)] backdrop-blur-md bg-black/40 text-white animate-fade-in-up">
      <h1 className="text-3xl font-bold text-center text-cyan-400 mb-2 animate-neon">AES-256 File Locker</h1>
      <p className="text-center text-cyan-300/80 mb-6">Securely encrypt or decrypt any file using a password.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mode Toggle */}
        <div className="flex bg-[#0a192f] border border-cyan-500/30 rounded-lg p-1">
          <button type="button" onClick={() => setMode('encrypt')} className={`w-1/2 p-2 rounded-md transition-colors ${isEncrypt ? 'bg-cyan-800' : 'hover:bg-cyan-900/50'}`}>Encrypt</button>
          <button type="button" onClick={() => setMode('decrypt')} className={`w-1/2 p-2 rounded-md transition-colors ${!isEncrypt ? 'bg-cyan-800' : 'hover:bg-cyan-900/50'}`}>Decrypt</button>
        </div>

        {/* File Input */}
        <div>
          <label className="block text-cyan-400 mb-2">{isEncrypt ? "File to Encrypt" : "File to Decrypt"}</label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="w-full text-sm text-cyan-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-900 file:text-cyan-300 hover:file:bg-cyan-800"
            required
          />
          {file && <p className="text-xs text-cyan-500 mt-1">Selected: {file.name}</p>}
        </div>

        {/* Password Input */}
        <div>
          <label className="block text-cyan-400 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border border-cyan-500/30 rounded bg-[#0a192f] text-cyan-300 focus:ring-2 focus:ring-cyan-500"
            placeholder="Enter a strong password"
            required
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button type="submit" disabled={isLoading} className="w-full p-3 bg-cyan-900 hover:bg-cyan-800 text-cyan-400 rounded border border-cyan-500/30 shadow-[0_0_10px_rgba(0,255,255,0.2)] disabled:opacity-50 disabled:cursor-wait">
            {isLoading ? 'Processing...' : (isEncrypt ? 'Encrypt File' : 'Decrypt File')}
          </button>
          <button type="button" onClick={handleReset} className="p-3 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded">Reset</button>
        </div>
      </form>
      
      {/* Results Area */}
      <div className="mt-6 min-h-[6rem]">
        {error && <p className="p-3 bg-red-900/50 border border-red-500 text-red-300 rounded-md text-center">{error}</p>}
        {success && <p className="p-3 bg-green-900/50 border border-green-500 text-green-300 rounded-md text-center">{success}</p>}
        {downloadLink && (
            <button
                onClick={() => downloadLink.click()}
                className="w-full mt-4 p-3 bg-green-800 hover:bg-green-700 text-white font-bold rounded shadow-lg animate-fade-in-up"
            >
                Download Now
            </button>
        )}
      </div>
    </div>
  );
}
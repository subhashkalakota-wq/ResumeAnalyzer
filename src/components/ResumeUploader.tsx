import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, FileCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResumeUploaderProps {
  onFileSelect: (file: File | null, text: string) => void;
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({ onFileSelect }) => {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'upload' | 'text'>('upload');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      onFileSelect(selectedFile, '');
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    multiple: false
  });

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    onFileSelect(null, newText);
  };

  const clearFile = () => {
    setFile(null);
    onFileSelect(null, '');
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="flex gap-2 p-1 bg-slate-200 rounded-lg w-fit mx-auto">
        <button
          onClick={() => setMode('upload')}
          className={`px-4 py-2 rounded-md transition-all ${mode === 'upload' ? 'bg-white shadow-sm text-brand-600 font-medium' : 'text-slate-600 hover:text-slate-900'}`}
        >
          Upload File
        </button>
        <button
          onClick={() => setMode('text')}
          className={`px-4 py-2 rounded-md transition-all ${mode === 'text' ? 'bg-white shadow-sm text-brand-600 font-medium' : 'text-slate-600 hover:text-slate-900'}`}
        >
          Paste Text
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'upload' ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative"
          >
            {!file ? (
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all
                  ${isDragActive ? 'border-brand-500 bg-brand-50' : 'border-slate-300 hover:border-brand-400 hover:bg-slate-50'}`}
              >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                    <Upload size={32} />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-slate-900">
                      {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume'}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      Supports PDF, DOCX, JPG, PNG
                    </p>
                  </div>
                  <button className="mt-2 px-6 py-2 bg-brand-600 text-white rounded-full font-medium hover:bg-brand-700 transition-colors">
                    Browse Files
                  </button>
                </div>
              </div>
            ) : (
              <div className="border-2 border-brand-500 bg-brand-50 rounded-2xl p-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-200 rounded-lg flex items-center justify-center text-brand-700">
                    <FileCheck size={24} />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{file.name}</p>
                    <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button
                  onClick={clearFile}
                  className="p-2 hover:bg-brand-100 rounded-full text-slate-500 hover:text-red-500 transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <textarea
              value={text}
              onChange={handleTextChange}
              placeholder="Paste your resume content here..."
              className="w-full h-64 p-4 border-2 border-slate-300 rounded-2xl focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all resize-none font-sans"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

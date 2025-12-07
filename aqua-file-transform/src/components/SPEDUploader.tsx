// import React, { useState, useCallback } from 'react';
// import { Upload, FileText, AlertCircle } from 'lucide-react';
// import { useDropzone } from 'react-dropzone';

// const SPEDUploader = ({ onFileSelect, type, label }) => {
//   const [file, setFile] = useState(null);
//   const [error, setError] = useState(null);

//   const onDrop = useCallback((acceptedFiles) => {
//     const file = acceptedFiles[0];
//     if (file && file.name.endsWith('.txt')) {
//       setFile(file);
//       setError(null);
//       onFileSelect(file);
//     } else {
//       setError('Por favor, selecione um arquivo .txt');
//     }
//   }, [onFileSelect]);

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: {
//       'text/plain': ['.txt'],
//     },
//     maxFiles: 1,
//     onDragEnter: undefined,
//     onDragLeave: undefined,
//     onDragOver: undefined,
//     multiple: undefined
//   });

//   return (
//     <div className="w-full">
//       <label className="block text-sm font-medium text-gray-700 mb-2">
//         {label}
//       </label>
//       <div
//         {...getRootProps()}
//         className={`file-upload ${isDragActive ? 'dragover' : ''}`}
//       >
//         <input {...getInputProps()} />
//         <Upload className="w-12 h-12 text-gray-400 mb-4" />
//         {file ? (
//           <div className="text-center">
//             <FileText className="w-8 h-8 text-primary-600 mx-auto mb-2" />
//             <p className="text-sm font-medium text-gray-900">{file.name}</p>
//             <p className="text-xs text-gray-500">
//               {(file.size / 1024 / 1024).toFixed(2)} MB
//             </p>
//           </div>
//         ) : (
//           <div className="text-center">
//             <p className="text-sm text-gray-600 mb-2">
//               Arraste e solte o arquivo aqui, ou clique para selecionar
//             </p>
//             <p className="text-xs text-gray-500">Apenas arquivos .txt</p>
//           </div>
//         )}
//       </div>
//       {error && (
//         <div className="mt-2 flex items-center text-sm text-red-600">
//           <AlertCircle className="w-4 h-4 mr-1" />
//           {error}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SPEDUploader;
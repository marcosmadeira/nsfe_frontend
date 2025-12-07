//src/hooks/useFileUpload.ts
import { useState } from 'react';

export const useFileUpload = () => {
  const [referenceFile, setReferenceFile] = useState(null);
  const [auditFile, setAuditFile] = useState(null);

  const handleReferenceFileSelect = (file) => {
    setReferenceFile(file);
  };

  const handleAuditFileSelect = (file) => {
    setAuditFile(file);
  };

  const removeReferenceFile = () => {
    setReferenceFile(null);
  };

  const removeAuditFile = () => {
    setAuditFile(null);
  };

  const canCompare = referenceFile && auditFile;

  return {
    referenceFile,
    auditFile,
    canCompare,
    handleReferenceFileSelect,
    handleAuditFileSelect,
    removeReferenceFile,
    removeAuditFile,
  };
};
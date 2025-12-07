import { useState } from 'react';
import { compareSPEDFiles } from '../utils/api';

export const useSPEDComparison = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const compareFiles = async (referenceFile, auditFile) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('reference_file', referenceFile);
      formData.append('audit_file', auditFile);

      const response = await compareSPEDFiles(formData);
      setResult(response.data.comparison);
    } catch (err) {
      setError(err.response?.data?.message || 'Erro ao comparar arquivos');
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    if (!result) return;

    const reportData = {
      summary: result.summary,
      differences: result.differences,
      generatedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sped-comparison-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return {
    loading,
    error,
    result,
    compareFiles,
    exportReport,
  };
};
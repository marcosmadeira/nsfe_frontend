import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, FileText, Download } from 'lucide-react';
import clsx from 'clsx';

const ComparisonResult = ({ comparisonResult, onExport }) => {
  const { summary, differences } = comparisonResult;

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'error':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'warning':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default:
        return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Resumo */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo da Comparação</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">{summary.total_records_ref}</p>
            <p className="text-sm text-gray-600">Registros (Ref)</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">{summary.total_records_aud}</p>
            <p className="text-sm text-gray-600">Registros (Aud)</p>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <p className="text-2xl font-bold text-red-600">{summary.missing_records}</p>
            <p className="text-sm text-gray-600">Faltantes</p>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <p className="text-2xl font-bold text-yellow-600">{summary.value_differences}</p>
            <p className="text-sm text-gray-600">Diferenças</p>
          </div>
        </div>
      </div>

      {/* Diferenças */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Diferenças Encontradas</h3>
          <button
            onClick={onExport}
            className="btn btn-primary flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Exportar Relatório
          </button>
        </div>

        {differences.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <p className="text-lg font-medium text-gray-900">Nenhuma diferença encontrada!</p>
            <p className="text-gray-600">Os arquivos são idênticos.</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {differences.map((diff, index) => (
              <div
                key={index}
                className={clsx(
                  'p-4 rounded-lg border',
                  getSeverityColor(diff.severity)
                )}
              >
                <div className="flex items-start gap-3">
                  {getSeverityIcon(diff.severity)}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{diff.message}</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-white border">
                        {diff.record_type}
                      </span>
                    </div>
                    
                    {diff.type === 'value_difference' && (
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Valor Referência</p>
                          <p className="font-medium">
                            {formatCurrency(diff.reference_value)}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Valor Auditado</p>
                          <p className="font-medium">
                            {formatCurrency(diff.audit_value)}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600">Diferença</p>
                          <p className={clsx(
                            'font-medium',
                            diff.difference > 0 ? 'text-red-600' : 'text-green-600'
                          )}>
                            {formatCurrency(Math.abs(diff.difference))}
                            {diff.difference > 0 ? ' a mais' : ' a menos'}
                          </p>
                        </div>
                      </div>
                    )}

                    {diff.reference_data && (
                      <details className="mt-3">
                        <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-900">
                          Ver detalhes do registro de referência
                        </summary>
                        <pre className="mt-2 p-3 bg-gray-100 rounded text-xs overflow-x-auto">
                          {JSON.stringify(diff.reference_data, null, 2)}
                        </pre>
                      </details>
                    )}

                    {diff.audit_data && (
                      <details className="mt-3">
                        <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-900">
                          Ver detalhes do registro auditado
                        </summary>
                        <pre className="mt-2 p-3 bg-gray-100 rounded text-xs overflow-x-auto">
                          {JSON.stringify(diff.audit_data, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonResult;
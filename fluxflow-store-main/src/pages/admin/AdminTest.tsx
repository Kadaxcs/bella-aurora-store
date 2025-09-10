import React from 'react';

const AdminTest: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          🔧 Teste do Sistema Administrativo
        </h1>
        <p className="text-gray-600 mb-4">
          Se você está vendo esta mensagem, o sistema está funcionando!
        </p>
        <div className="space-y-2">
          <p><strong>Status:</strong> ✅ Funcionando</p>
          <p><strong>Componente:</strong> AdminTest</p>
          <p><strong>Rota:</strong> /admin/test</p>
        </div>
      </div>
    </div>
  );
};

export default AdminTest;


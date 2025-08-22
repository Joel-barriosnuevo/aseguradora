import React from 'react';
import { Users } from 'lucide-react';

const Clientes = () => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Gestión de Clientes</h1>
            <p className="text-indigo-100">Administra la información de los clientes</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-200 text-center">
        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-600 mb-2">Gestión de Clientes</h3>
        <p className="text-sm text-gray-500">
          Esta funcionalidad estará disponible próximamente. Aquí podrás gestionar clientes, 
          ver historiales, y administrar sus pólizas.
        </p>
      </div>
    </div>
  );
};

export default Clientes;

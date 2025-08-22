import React from 'react';
import { Settings } from 'lucide-react';

const Configuracion = () => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-gray-600 to-gray-700 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <Settings className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Configuración</h1>
            <p className="text-gray-100">Configura los parámetros del sistema</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-200 text-center">
        <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-600 mb-2">Configuración del Sistema</h3>
        <p className="text-sm text-gray-500">
          Esta funcionalidad estará disponible próximamente. Aquí podrás configurar parámetros 
          del sistema, usuarios, permisos y preferencias.
        </p>
      </div>
    </div>
  );
};

export default Configuracion;

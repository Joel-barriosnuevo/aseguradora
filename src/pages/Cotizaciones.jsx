import React from 'react';
import { FileText } from 'lucide-react';

const Cotizaciones = () => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <FileText className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Gestión de Cotizaciones</h1>
            <p className="text-red-100">Administra y revisa las cotizaciones generadas</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-200 text-center">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-600 mb-2">Gestión de Cotizaciones</h3>
        <p className="text-sm text-gray-500">
          Esta funcionalidad estará disponible próximamente. Aquí podrás ver todas las cotizaciones 
          generadas, su estado, y gestionar el proceso de venta.
        </p>
      </div>
    </div>
  );
};

export default Cotizaciones;

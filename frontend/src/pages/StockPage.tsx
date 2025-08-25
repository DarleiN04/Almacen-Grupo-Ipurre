import React, { useEffect, useState } from 'react';

interface Material {
  id: number;
  name: string;
  unit: string;
  min_stock: number;
  current_stock?: number;
}

export default function StockPage() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:4000/api/materials')
      .then(res => {
        if (!res.ok) throw new Error('Error al obtener materiales');
        return res.json();
      })
      .then(data => {
        setMaterials(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">📦 Stock de Materiales</h2>

      {loading && <p className="text-gray-600">Cargando materiales...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        materials.length === 0 ? (
          <p className="text-gray-600">No hay materiales registrados.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-lg overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">ID</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Nombre</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Unidad</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Stock Mínimo</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Stock Actual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {materials.map(m => (
                  <tr key={m.id}>
                    <td className="px-4 py-2">{m.id}</td>
                    <td className="px-4 py-2">{m.name}</td>
                    <td className="px-4 py-2">{m.unit}</td>
                    <td className="px-4 py-2">{Number(m.min_stock).toFixed(0)}</td>
                    <td className="px-4 py-2">{m.current_stock != null ? Number(m.current_stock).toFixed(0) : '0'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}

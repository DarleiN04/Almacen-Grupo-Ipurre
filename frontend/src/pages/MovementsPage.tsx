import React, { useEffect, useState } from 'react';

interface Movement {
  id: number;
  type?: string;
  quantity: number;
  material_name?: string;
  work_name?: string;
}

export default function MovementsPage() {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [works, setWorks] = useState<any[]>([]);

  const [materialId, setMaterialId] = useState('');
  const [workId, setWorkId] = useState('');
  const [movementType, setMovementType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');

  const loadMovements = () => {
    fetch('http://localhost:4000/api/movements')
      .then(res => res.json())
      .then(data => setMovements(data))
      .catch(err => console.error('Error al obtener movimientos:', err));
  };

  useEffect(() => {
    loadMovements();

    fetch('http://localhost:4000/api/materials')
      .then(res => res.json())
      .then(data => setMaterials(data));

    fetch('http://localhost:4000/api/works')
      .then(res => res.json())
      .then(data => setWorks(data));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      material_id: Number(materialId),
      work_id: Number(workId),
      movement_type: movementType,
      quantity: Number(quantity),
      notes: notes ?? ""

    };

    fetch('http://localhost:4000/api/movements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(async res => {
        if (!res.ok) {
          const text = await res.text().catch(() => '');
          throw new Error(text || 'Error al crear movimiento');
        }
        return res.json();
      })
      .then(() => {
        alert('Movimiento creado correctamente');
        setMaterialId('');
        setWorkId('');
        setMovementType('');
        setQuantity('');
        setNotes('');
        loadMovements();
      })
      .catch(err => alert(err.message));
  };

  const handleDelete = (id: number) => {
    if (!confirm('¿Seguro que quieres eliminar este movimiento?')) return;
    fetch(`http://localhost:4000/api/movements/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Error al eliminar movimiento');
        loadMovements();
      })
      .catch(err => alert(err.message));
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Agregar Movimiento</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Material</label>
          <select
            value={materialId}
            onChange={e => setMaterialId(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          >
            <option value="">Seleccione material</option>
            {materials.map(m => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Obra</label>
          <select
            value={workId}
            onChange={e => setWorkId(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          >
            <option value="">Seleccione obra</option>
            {works.map(w => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Tipo de movimiento</label>
          <select
            value={movementType}
            onChange={e => setMovementType(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          >
            <option value="">Seleccione tipo</option>
            <option value="SALIDA">SALIDA</option>
            <option value="DEVOLUCION">DEVOLUCIÓN</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Cantidad</label>
          <input
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            required
            min="1"
            step="1"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Notas</label>
          <input
            type="text"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white transition"
          >
            Guardar
          </button>
        </div>
      </form>

      <h2 className="text-xl font-semibold mb-3 text-gray-800">Lista de Movimientos</h2>
      {movements.length === 0 ? (
        <p className="text-gray-600">No hay movimientos registrados.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Tipo</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Cantidad</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Material</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Obra</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {movements.map(m => (
                <tr key={m.id}>
                  <td className="px-4 py-2">{m.type?.toUpperCase() || 'SIN TIPO'}</td>
                  <td className="px-4 py-2">{m.quantity}</td>
                  <td className="px-4 py-2">{m.material_name || 'Sin material'}</td>
                  <td className="px-4 py-2">{m.work_name || 'Sin obra'}</td>
                  <td className="px-4 py-2 text-right">
                    <button
                      onClick={() => handleDelete(m.id)}
                      className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-sm transition"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

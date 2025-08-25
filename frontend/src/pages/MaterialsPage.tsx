import { useEffect, useState } from 'react';

export default function MaterialsPage() {
  const API_URL = 'http://localhost:4000/api/materials';

  const [name, setName] = useState('');
  const [unit, setUnit] = useState('');
  const [minStock, setMinStock] = useState<number | ''>('');
  const [currentStock, setCurrentStock] = useState<number | ''>('');
  const [materials, setMaterials] = useState<any[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [editId, setEditId] = useState<number | null>(null);

  // Cargar materiales
  const loadMaterials = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Error al cargar materiales');
      const data = await res.json();
      setMaterials(data);
    } catch (error: any) {
      setErr(error.message);
    }
  };

  useEffect(() => {
    loadMaterials();
  }, []);

  // Guardar o actualizar
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);

    if (!name.trim()) return setErr('El nombre es obligatorio');
    if (!unit.trim()) return setErr('La unidad es obligatoria');

    if (minStock === '' || !Number.isInteger(Number(minStock))) {
      return setErr('El stock mínimo debe ser un número entero');
    }
    if (currentStock !== '' && !Number.isInteger(Number(currentStock))) {
      return setErr('El stock actual debe ser un número entero');
    }

    const body: any = {
      name: name.trim(),
      unit: unit.trim(),
      min_stock: Number(minStock)
    };
    if (currentStock !== '') body.current_stock = Number(currentStock);

    try {
      let res;
      if (editId) {
        res = await fetch(`${API_URL}/${editId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
      } else {
        res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Error en la operación');
      }

      setMsg(editId ? '✅ Material actualizado' : '✅ Material creado');
      setName('');
      setUnit('');
      setMinStock('');
      setCurrentStock('');
      setEditId(null);
      await loadMaterials();
    } catch (error: any) {
      setErr(error.message);
    }
  };

  // Eliminar
  const handleDelete = async (id: number) => {
    if (!confirm('¿Seguro que quieres eliminar este material?')) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Error al eliminar material');
      await loadMaterials();
    } catch (error: any) {
      setErr(error.message);
    }
  };

  // Editar
  const startEdit = (material: any) => {
    setEditId(material.id);
    setName(material.name);
    setUnit(material.unit);
    setMinStock(material.min_stock);
    setCurrentStock(material.current_stock ?? '');
    setMsg(null);
    setErr(null);
    
  };

  return (
    <div className="max-w-5xl mx-auto mt-8 p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-xl">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">📦 Materiales</h2>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block font-semibold mb-1">Nombre</label>
          <input
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Unidad</label>
          <input
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={unit}
            onChange={e => setUnit(e.target.value)}
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Stock mínimo</label>
          <input
            type="number"
            step="1"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={minStock}
            onChange={e => setMinStock(e.target.value === '' ? '' : Number(e.target.value))}
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Stock actual (opcional)</label>
          <input
            type="number"
            step="1"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={currentStock}
            onChange={e => setCurrentStock(e.target.value === '' ? '' : Number(e.target.value))}
          />
        </div>
        <div className="md:col-span-2 flex gap-2 justify-end">
          <button
            type="submit"
            className={`${editId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'} text-white px-6 py-2 rounded-lg shadow transition`}
          >
            {editId ? 'Actualizar' : 'Guardar'}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setName('');
                setUnit('');
                setMinStock('');
                setCurrentStock('');
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg shadow transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Mensajes */}
      {msg && <p className="text-green-600 font-semibold mb-4">{msg}</p>}
      {err && <p className="text-red-600 font-semibold mb-4">{err}</p>}

      {/* Tabla */}
      <h3 className="text-xl font-bold mb-3">📋 Lista de materiales</h3>
      {materials.length === 0 ? (
        <p className="text-gray-600">No hay materiales registrados.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Nombre</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Unidad</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Stock mínimo</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Stock actual</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {materials.map(m => (
                <tr key={m.id}>
                  <td className="px-4 py-2">{m.name}</td>
                  <td className="px-4 py-2">{m.unit}</td>
                  <td className="px-4 py-2">{m.min_stock}</td>
                  <td className="px-4 py-2">{m.current_stock ?? '-'}</td>
                  <td className="px-4 py-2 text-right">
                    <td className="px-4 py-2 flex gap-2 justify-end">
  <button
    onClick={() => startEdit(m)}
    className="px-3 py-1 rounded-md bg-yellow-500 hover:bg-yellow-600 text-white text-sm transition"
  >
    Editar
  </button>
  <button
    onClick={() => handleDelete(m.id)}
    className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-sm transition"
  >
    Eliminar
  </button>
</td>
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

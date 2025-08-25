import { useEffect, useState } from 'react';

export default function WorksPage() {
  const API_URL = 'http://localhost:4000/api/works';

  const [works, setWorks] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  const loadWorks = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Error al cargar obras');
      const data = await res.json();
      setWorks(data);
    } catch (error: any) {
      setErr(error.message);
    }
  };

  useEffect(() => {
    loadWorks();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);

    if (!name.trim()) return setErr('El nombre es obligatorio');
    if (!location.trim()) return setErr('La ubicación es obligatoria');

    const body = { name: name.trim(), location: location.trim() };

    try {
      setLoading(true);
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

      setMsg(editId ? 'Obra actualizada' : 'Obra creada');
      setName('');
      setLocation('');
      setEditId(null);
      await loadWorks();
    } catch (error: any) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Seguro que quieres eliminar esta obra?')) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Error al eliminar');
      }
      setWorks(works.filter(w => w.id !== id));
    } catch (error: any) {
      setErr(error.message);
    }
  };

  const startEdit = (work: any) => {
    setEditId(work.id);
    setName(work.name);
    setLocation(work.location);
    setMsg(null);
    setErr(null);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-xl p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Obras</h2>

      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nombre</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Ubicación</label>
          <input
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-50"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className={`px-4 py-2 rounded-md text-white ${editId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'} transition`}
          >
            {loading ? 'Guardando…' : editId ? 'Actualizar' : 'Guardar'}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setName('');
                setLocation('');
              }}
              className="px-4 py-2 rounded-md bg-gray-500 hover:bg-gray-600 text-white transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {msg && <p className="text-green-600 mb-4">{msg}</p>}
      {err && <p className="text-red-600 mb-4">{err}</p>}

      <h3 className="text-lg font-semibold mb-2 text-gray-800">Lista</h3>
      <ul className="divide-y divide-gray-200">
        {works.map(w => (
          <li key={w.id} className="py-3 flex justify-between items-center">
            <span className="text-gray-700">{w.name} — {w.location}</span>
            <div className="flex gap-2">
              <button
                onClick={() => startEdit(w)}
                className="px-3 py-1 rounded-md bg-yellow-500 hover:bg-yellow-600 text-white text-sm transition"
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(w.id)}
                className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-sm transition"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

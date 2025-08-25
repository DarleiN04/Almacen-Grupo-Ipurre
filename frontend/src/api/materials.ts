import { API_BASE } from './client';

export type MaterialInput = {
  name: string;
  unit: string;
  min_stock: number;
  current_stock?: number;
};

export async function createMaterial(input: MaterialInput) {
  const res = await fetch(`${API_BASE}/materials`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  });
  if (!res.ok) {
    let msg = 'Error al crear material';
    try {
      const data = await res.json();
      msg = data?.message || JSON.stringify(data?.errors) || msg;
    } catch {}
    throw new Error(msg);
  }
  return res.json(); // { id: number }
}

export async function listMaterials() {
  const res = await fetch(`${API_BASE}/materials`);
  if (!res.ok) throw new Error('Error al listar materiales');
  return res.json(); // Material[]
}

export type Material = {
  id: number;
  name: string;
  unit: string;
  min_stock: number;
  current_stock: number;
};

export type Work = {
  id: number;
  name: string;
  location?: string;
  status: 'ACTIVA' | 'PAUSADA' | 'CERRADA';
};

export type Movement = {
  id: number;
  material_id: number;
  work_id: number;
  movement_type: 'SALIDA' | 'DEVOLUCION';
  quantity: number;
  notes?: string;
  moved_at: string;
};

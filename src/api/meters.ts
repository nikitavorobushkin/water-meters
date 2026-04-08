import { MeterResponse } from '@/types/meter';

export const fetchMeters = async (
  page: number,
  limit = 20
): Promise<MeterResponse> => {
  const offset = (page - 1) * limit;
  const res = await fetch(`/api/test/meters/?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('Ошибка сети');

  return await res.json();
};

export const fetchNextMeters = async (
  offset: number,
  limit = 1
): Promise<MeterResponse> => {
  // Для догрузки после удаления
  const res = await fetch(`/api/test/meters/?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('Ошибка сети при подгрузке следующего');

  return await res.json();
};

export const deleteMeter = async (id: string) => {
  const res = await fetch(`/api/test/meters/${id}/`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    throw new Error('Ошибка удаления');
  }

  return true;
};

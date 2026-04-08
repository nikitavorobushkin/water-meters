import { AreaDTO } from '@/types/area';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const cache = new Map<string, AreaDTO>();

export const fetchArea = async (id: string): Promise<AreaDTO> => {
  if (cache.has(id)) return cache.get(id)!;

  const res = await fetch(`${API_BASE_URL}/test/areas/?id=${id}`);
  const data = await res.json();
  const area = data.results[0]; // приходит только один
  cache.set(id, area);
  return area;
};

export const fetchAreas = async (
  ids: string[]
): Promise<Record<string, AreaDTO>> => {
  const results: Record<string, AreaDTO> = {};

  await Promise.all(
    ids.map(async (id) => {
      results[id] = await fetchArea(id);
    })
  );

  return results;
};

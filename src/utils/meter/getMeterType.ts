import { meterTypeMap } from './meterTypeMap';

const isMeterType = (type: string): type is keyof typeof meterTypeMap => {
  return type in meterTypeMap;
};

export const getMeterType = (types: string[]) => {
  const found = types.find(isMeterType);

  if (!found) {
    return { label: 'Неизвестно', icon: null };
  }

  return meterTypeMap[found];
};

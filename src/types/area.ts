export type AreaDTO = {
  id: string;
  number?: number;
  str_number?: string;
  str_number_full?: string;
  house: {
    id: string;
    address: string;
    fias_addrobjs?: string[];
  };
};

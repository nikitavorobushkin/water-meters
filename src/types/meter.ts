export type MeterDTO = {
  id: string;
  _type: string[];
  is_automatic: boolean;
  area: {
    id: string;
  };
  description: string | null;
  installation_date: string | null;
  initial_values: number[];
};

export type MeterResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: MeterDTO[];
};

export interface MeterWithArea extends MeterDTO {
  areaFull?: {
    address: string;
    str_number_full: string;
  };
  _isPlaceholder?: boolean;
}

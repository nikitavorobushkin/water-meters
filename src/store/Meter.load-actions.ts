import { flow, cast } from 'mobx-state-tree';
import { fetchMeters } from '@/api/meters';
import { fetchAreas } from '@/api/areas';
import { AreaDTO } from '@/types/area';
import { MeterDTO, MeterWithArea } from '@/types/meter';
import { IMeterStore } from './MeterStore';

export const createLoadActions = (self: IMeterStore) => ({
  enrichMeters: flow(function* (metersData: MeterDTO[]) {
    const areaIds = Array.from(
      new Set(metersData.map((meter) => meter.area?.id).filter(Boolean))
    ) as string[];

    const areasMap: Record<string, AreaDTO> =
      areaIds.length > 0 ? yield fetchAreas(areaIds) : {};

    const enrichedResult: MeterWithArea[] = metersData.map((meter) => ({
      ...meter,
      id: String(meter.id),
      _type: Array.isArray(meter._type)
        ? meter._type
        : meter._type
          ? [meter._type]
          : [],
      areaFull: meter.area?.id
        ? {
            address: areasMap[meter.area.id]?.house.address ?? '-',
            str_number_full: areasMap[meter.area.id]?.str_number_full ?? '-',
          }
        : undefined,
    }));

    return enrichedResult;
  }),

  loadMeters: flow(function* (pageNumber: number) {
    self.loading = true;
    self.error = undefined;

    self.meters.clear();

    try {
      const responseData: { count: number; results: MeterDTO[] } =
        yield fetchMeters(pageNumber, self.limit);

      const enrichedMeters: MeterWithArea[] = yield self.enrichMeters(
        responseData.results
      );

      self.count = responseData.count;
      self.page = pageNumber;

      self.meters.replace(cast(enrichedMeters));
    } catch (error: unknown) {
      if (error instanceof Error) {
        self.error = error.message;
      } else {
        self.error = 'Ошибка загрузки';
      }
    } finally {
      self.loading = false;
    }
  }),
});

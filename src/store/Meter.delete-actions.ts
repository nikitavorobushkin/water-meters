import { flow, cast, SnapshotOut } from 'mobx-state-tree';
import { deleteMeter } from '@/api/meters';
import { IMeterStore } from '@/store/MeterStore.ts';
import { MeterWithArea } from '@/types/meter.ts';
import { MeterModel } from '@/store/Meter.model.ts';

export const createDeleteActions = (self: IMeterStore) => ({
  processDeleteQueue: flow(function* () {
    if (self.isProcessingDelete || self.deleteQueue.length === 0) return;
    self.isProcessingDelete = true;

    while (self.deleteQueue.length > 0) {
      const queueItem: {
        id: string;
        snapshot: SnapshotOut<typeof MeterModel>;
      } = self.deleteQueue[0];
      try {
        yield deleteMeter(queueItem.id);

        const realCount = self.meters.filter(
          (meter: MeterWithArea) => !meter._isPlaceholder
        ).length;

        const nextOffset: string =
          (self.page - 1) * self.limit +
          realCount +
          (self.deleteQueue.length - 1);

        const response = yield fetch(
          `/api/test/meters/?limit=1&offset=${nextOffset}`
        );

        const placeholderIndex = self.meters.findIndex(
          (meter: MeterWithArea) => meter._isPlaceholder
        );

        if (response.ok) {
          const data = yield response.json();

          if (data.results?.length > 0) {
            const enrichedMeters = yield self.enrichMeters(data.results);

            if (placeholderIndex !== -1) {
              const isDuplicate = self.meters.some(
                (meter: MeterWithArea) => meter.id === enrichedMeters[0].id
              );

              if (!isDuplicate) {
                self.meters[placeholderIndex] = cast(enrichedMeters[0]);
              } else {
                self.meters.splice(placeholderIndex, 1);
              }
            }
          } else if (placeholderIndex !== -1) {
            self.meters.splice(placeholderIndex, 1);
          }
        }
      } catch (error) {
        console.error(error);
        const placeholderIndex = self.meters.findIndex(
          (meter: MeterWithArea) => meter._isPlaceholder
        );

        if (placeholderIndex !== -1) {
          self.meters[placeholderIndex] = cast(queueItem.snapshot);
          self.count += 1;
        }
      } finally {
        self.deleteQueue.shift();
      }
    }
    self.isProcessingDelete = false;
  }),
});

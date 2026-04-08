import { types, Instance, getSnapshot, cast, flow } from 'mobx-state-tree';
import { MeterModel } from './Meter.model';
import { createLoadActions } from './Meter.load-actions';
import { createDeleteActions } from './Meter.delete-actions';

export const MeterStore = types
  .model('MeterStore', {
    meters: types.array(MeterModel),
    count: types.optional(types.number, 0),
    loading: types.optional(types.boolean, false),
    error: types.maybe(types.string),
    page: types.optional(types.number, 1),
    limit: types.optional(types.number, 20),
  })
  .volatile(() => ({
    isProcessingDelete: false,
    deleteQueue: [] as { id: string; snapshot: any }[],
  }))
  .views((self) => ({
    get totalPages() {
      return Math.ceil(self.count / self.limit) || 1;
    },
  }))
  .actions((self) => {
    const loadActions = createLoadActions(self);
    const deleteActions = createDeleteActions(self);

    return {
      ...loadActions,
      ...deleteActions,

      setPage: flow(function* (newPage: number) {
        self.page = newPage;
        yield self.loadMeters(newPage);
      }),

      removeMeter(meterId: string) {
        const meterIndex = self.meters.findIndex(
          (meter) => meter.id === meterId
        );

        if (meterIndex === -1 || self.meters[meterIndex]._isPlaceholder) return;

        const snapshot = getSnapshot(self.meters[meterIndex]);

        self.meters[meterIndex] = cast({
          id: `__placeholder__-${meterId}`,
          _isPlaceholder: true,
          _type: [],
          is_automatic: false,
        });

        self.count = Math.max(0, self.count - 1);

        self.deleteQueue.push({ id: meterId, snapshot });
        self.processDeleteQueue();
      },
    };
  });

export const meterStore = MeterStore.create({});
export type IMeterStore = Instance<typeof MeterStore>;

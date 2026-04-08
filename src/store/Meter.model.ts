import { types } from 'mobx-state-tree';

export const MeterModel = types.model('Meter', {
  id: types.identifier,
  _type: types.optional(types.array(types.string), []),
  installation_date: types.maybe(types.string),
  is_automatic: types.maybeNull(types.boolean),
  initial_values: types.optional(types.array(types.frozen()), []),
  description: types.maybe(types.string),
  areaFull: types.maybe(
    types.model({
      address: types.string,
      str_number_full: types.string,
    })
  ),
  _isPlaceholder: types.optional(types.boolean, false),
});

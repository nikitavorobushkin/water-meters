import hotWaterIcon from '@/assets/icons/hot-water.svg';
import coldWaterIcon from '@/assets/icons/cold-water.svg';
import electricityIcon from '@/assets/icons/electricity.svg';
import heatIcon from '@/assets/icons/heat.svg';

export const meterTypeMap = {
  HotWaterAreaMeter: {
    label: 'ГВС',
    icon: hotWaterIcon,
  },
  ColdWaterAreaMeter: {
    label: 'ХВС',
    icon: coldWaterIcon,
  },
  ElectricityAreaMeter: {
    label: 'ЭЛДТ',
    icon: electricityIcon,
  },
  HeatAreaMeter: {
    label: 'ТПЛ',
    icon: heatIcon,
  },
} as const;

import { getMeterType } from '@/utils/meter';
import { TypeCell } from './MeterTypeCell.styles.ts';

interface MeterTypeCellProps {
  type: string[];
}

export const MeterTypeCell = ({ type }: MeterTypeCellProps) => {
  const { label, icon } = getMeterType(type);

  return (
    <TypeCell width={120} color="grey80">
      {icon && <img src={icon} alt={label} />}
      {label}
    </TypeCell>
  );
};

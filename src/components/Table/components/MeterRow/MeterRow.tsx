import { getMeterType } from '@/utils/meter';
import { formatDate } from '@/utils/date';
import trashIcon from '@/assets/icons/trash.svg';
import { MeterWithArea } from '@/types/meter.ts';

import { TableCell } from '@/components/Table/Table.styles';
import { TableRow, Truncate, DeleteButton } from './MeterRow.styles.ts';

interface MeterRowProps {
  meter: MeterWithArea;
  index: number;
  startIndex: number;
  onDelete: (id: string) => void;
}

export const MeterRow = ({
  meter,
  index,
  startIndex,
  onDelete,
}: MeterRowProps) => {
  const { label, icon } = getMeterType(meter._type);

  return (
    <TableRow>
      <TableCell width={48} $centered color="grey60">
        {startIndex + index + 1}
      </TableCell>

      <TableCell width={120} color="grey80">
        {icon && <img src={icon} alt={label} />}
        {label}
      </TableCell>

      <TableCell width={160} color="grey70">
        {formatDate(meter.installation_date)}
      </TableCell>

      <TableCell width={128} color="grey70">
        {meter.is_automatic ? 'Да' : 'Нет'}
      </TableCell>

      <TableCell width={146} color="grey70">
        {meter.initial_values?.[0] ?? '-'}
      </TableCell>

      <TableCell width={430} color="grey70">
        <Truncate>
          {meter.areaFull
            ? `${meter.areaFull.address}, ${meter.areaFull.str_number_full}`
            : '-'}
        </Truncate>
      </TableCell>

      <TableCell width={304} color="grey60">
        {meter.description ?? '-'}
      </TableCell>

      <TableCell width={60}>
        <DeleteButton onClick={() => onDelete(meter.id)}>
          <img src={trashIcon} alt="Удалить" />
        </DeleteButton>
      </TableCell>
    </TableRow>
  );
};

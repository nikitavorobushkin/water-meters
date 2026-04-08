import { TableCell } from '@/components/Table/Table.styles.ts';
import { Skeleton } from './TableRowSkeleton.styles.ts';
import { TableRow } from '@/components/Table/components/MeterRow/MeterRow.styles.ts';

export const TableRowSkeleton = () => {
  return (
    <TableRow>
      <TableCell width={48}>
        <Skeleton />
      </TableCell>
      <TableCell width={120}>
        <Skeleton />
      </TableCell>
      <TableCell width={160}>
        <Skeleton />
      </TableCell>
      <TableCell width={128}>
        <Skeleton />
      </TableCell>
      <TableCell width={146}>
        <Skeleton />
      </TableCell>
      <TableCell width={430}>
        <Skeleton />
      </TableCell>
      <TableCell width={304}>
        <Skeleton />
      </TableCell>
      <TableCell width={60}>
        <Skeleton />
      </TableCell>
    </TableRow>
  );
};

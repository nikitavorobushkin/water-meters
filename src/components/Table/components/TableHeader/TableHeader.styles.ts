import styled from 'styled-components';
import { TableCell } from '@/components/Table/Table.styles.ts';

export const HeaderCell = styled(TableCell)`
  font-weight: 500;
  block-size: ${({ theme }) => theme.size.sm};
  font-size: ${({ theme }) => theme.fontSize.sm};
  line-height: 1.23;
`;

export const TableHeader = styled.header`
  display: flex;
  position: sticky;
  top: 0;
  background: ${({ theme }) => theme.colors.grey25};
  z-index: 1;
  padding-right: 6px;
`;

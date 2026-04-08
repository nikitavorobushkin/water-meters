import {
  HeaderCell,
  TableHeader as StyledTableHeader,
} from './TableHeader.styles.ts';

export const TableHeader = () => (
  <StyledTableHeader>
    <HeaderCell width={48} $centered>
      №
    </HeaderCell>
    <HeaderCell width={120}>Тип</HeaderCell>
    <HeaderCell width={160}>Дата установки</HeaderCell>
    <HeaderCell width={128}>Автоматический</HeaderCell>
    <HeaderCell width={146}>Текущие показания</HeaderCell>
    <HeaderCell width={430}>Адрес</HeaderCell>
    <HeaderCell width={304}>Примечание</HeaderCell>
    <HeaderCell width={60}></HeaderCell>
  </StyledTableHeader>
);

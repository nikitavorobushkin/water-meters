import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { observer } from 'mobx-react-lite';

import { meterStore } from '@/store';
import { MeterWithArea } from '@/types/meter.ts';

import {
  Container,
  PageHeader,
  TableContainer,
  TableFooter,
  TableInner,
  TableScroll,
  TableWrapper,
} from '@/components/Table/Table.styles.ts';

import {
  TableRowSkeleton,
  TableHeader,
  MeterRow,
  Pagination,
} from '@/components/Table';

export const Table = observer(() => {
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    meters,
    loading,
    removeMeter,
    page: currentPage,
    totalPages,
    setPage,
    limit,
    loadMeters,
  } = meterStore;

  useEffect(() => {
    const urlPage = Number(searchParams.get('page')) || 1;
    loadMeters(urlPage);
  }, []);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSearchParams({ page: String(newPage) });
  };

  const startIndex = (currentPage - 1) * limit;

  const showSkeletons = loading || meters.length === 0;

  return (
    <Container>
      <PageHeader>Список счетчиков</PageHeader>
      <TableWrapper>
        <TableHeader />

        <TableScroll>
          <TableInner>
            <TableContainer>
              {showSkeletons
                ? Array.from({ length: limit }).map((_, i) => (
                    <TableRowSkeleton key={`skeleton-${i}`} />
                  ))
                : meters.map((meter: MeterWithArea, index: number) =>
                    meter._isPlaceholder ? (
                      <TableRowSkeleton key={`skeleton-${index}`} />
                    ) : (
                      <MeterRow
                        key={meter.id}
                        meter={meter}
                        index={index}
                        startIndex={startIndex}
                        onDelete={removeMeter}
                      />
                    )
                  )}
            </TableContainer>
          </TableInner>
        </TableScroll>

        <TableFooter>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </TableFooter>
      </TableWrapper>
    </Container>
  );
});

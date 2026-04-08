import { getPaginationPages } from '@/utils/pagination';
import { PaginationButton } from './Pagination.styles.ts';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  return (
    <>
      {getPaginationPages(currentPage, totalPages).map((page, idx) =>
        page === '...' ? (
          <PaginationButton key={`dots-${idx}`}>{page}</PaginationButton>
        ) : (
          <PaginationButton
            key={page}
            $active={Number(page) === currentPage}
            onClick={() => onPageChange(Number(page))}
          >
            {page}
          </PaginationButton>
        )
      )}
    </>
  );
};

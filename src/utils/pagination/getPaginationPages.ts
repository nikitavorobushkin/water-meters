export const getPaginationPages = (
  current: number,
  total: number,
  delta = 1
): (number | '...')[] => {
  const pages: (number | '...')[] = [];

  for (let i = 1; i <= total; i++) {
    if (
      i <= 3 ||
      i > total - 3 ||
      (i >= current - delta && i <= current + delta)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return pages;
};

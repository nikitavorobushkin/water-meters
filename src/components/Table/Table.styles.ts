import styled from 'styled-components';

export const Container = styled.main`
  max-inline-size: calc(
    ${({ theme }) => theme.containerWidth} +
      (${({ theme }) => theme.containerPaddingX} * 2)
  );
  margin-inline: auto;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding-inline: ${({ theme }) => theme.spacing.md};
  padding-block: ${({ theme }) => theme.spacing.lg};
`;

export const PageHeader = styled.h1`
  line-height: 1.33;
  font-weight: 500;
  font-size: ${({ theme }) => theme.fontSize.lg};
  color: ${({ theme }) => theme.colors.grey70};
  padding-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const TableWrapper = styled.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.grey35};
  background: ${({ theme }) => theme.colors.grey10};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
`;

export const TableScroll = styled.div`
  flex: 1;
  overflow-x: auto;
`;

export const TableInner = styled.div`
  min-width: 1400px;
`;

export const TableContainer = styled.div`
  flex: 1;
`;

export const TableFooter = styled.footer`
  display: flex;
  inline-size: 100%;
  justify-content: end;
  align-items: center;
  border-top: 1px solid ${({ theme }) => theme.colors.grey40};
  background: ${({ theme }) => theme.colors.white};
  gap: ${({ theme }) => theme.spacing.sm};

  padding-inline: ${({ theme }) => theme.spacing.sm}
    ${({ theme }) => theme.spacing.lg};
  block-size: ${({ theme }) => theme.size.lg};
`;

export const TableCell = styled.div<{
  width?: number;
  $centered?: boolean;
  color?: 'grey50' | 'grey60' | 'grey70' | 'grey80';
}>`
  inline-size: ${({ width }) => (width ? `${width}px` : 'auto')};
  flex: none;
  display: flex;
  align-items: center;
  justify-content: ${({ $centered }) => ($centered ? 'center' : 'flex-start')};
  gap: ${({ theme }) => theme.spacing.sm};
  line-height: 1.43;
  white-space: nowrap;

  padding-block: ${({ theme }) => theme.spacing.xs};
  block-size: ${({ theme }) => theme.size.lg};
  padding-inline: ${({ theme, $centered }) =>
    !$centered ? theme.spacing.md : 0};
  color: ${({ theme, color }) =>
    color ? theme.colors[color] : theme.colors.grey50};
`;

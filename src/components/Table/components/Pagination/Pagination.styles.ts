import styled from 'styled-components';

export const PaginationButton = styled.button<{ $active?: boolean }>`
  inline-size: ${({ theme }) => theme.size.sm};
  block-size: ${({ theme }) => theme.size.sm};
  border: 1px solid #ced5de;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  line-height: 1.14;

  font-weight: 400;
  font-size: ${({ theme }) => theme.fontSize.md};
  color: ${({ theme }) => theme.colors.grey70};

  background-color: ${({ $active, theme }) =>
    $active ? theme.colors.grey30 : theme.colors.white};

  &:hover {
    background-color: ${({ theme }) => theme.colors.grey20};
  }
`;

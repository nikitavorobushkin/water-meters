import styled from 'styled-components';

export const DeleteButton = styled.button`
  opacity: 0;
  transition: opacity 0.2s ease;
  flex: none;

  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: ${({ theme }) => theme.size.md};
  block-size: ${({ theme }) => theme.size.md};

  background-color: ${({ theme }) => theme.colors.red10};
  color: ${({ theme }) => theme.colors.red30};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.xs};
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.red20};
  }

  &:disabled {
    cursor: not-allowed;

    &:hover {
      background-color: ${({ theme }) => theme.colors.red20};
      opacity: 0.5;
    }
  }
`;

export const Truncate = styled.p`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis; // чтобы показывались "..."
  margin: 0;
`;

export const TableRow = styled.div`
  display: flex;
  position: relative;
  background: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.grey40};
  cursor: pointer;
  flex: none;
  width: 100%;

  &:hover {
    background: ${({ theme }) => theme.colors.grey10};
  }

  &:hover button {
    opacity: 1;
  }
`;

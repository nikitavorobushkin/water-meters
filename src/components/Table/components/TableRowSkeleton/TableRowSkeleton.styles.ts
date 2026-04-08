import styled from 'styled-components';

export const Skeleton = styled.div`
  inline-size: 100%;
  height: 24px;
  border-radius: 4px;

  background: linear-gradient(90deg, #eee 25%, #ddd 37%, #eee 63%);

  background-size: 400% 100%;
  animation: shimmer 1.4s ease infinite;

  @keyframes shimmer {
    0% {
      background-position: 100% 0;
    }
    100% {
      background-position: 0 0;
    }
  }
`;

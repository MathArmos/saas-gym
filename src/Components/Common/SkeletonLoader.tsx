import styled, { keyframes } from 'styled-components';

interface SkeletonLoaderProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  rows?: number;
  gap?: string;
}

const shimmer = keyframes`
  0% {
    background-position: -468px 0;
  }
  100% {
    background-position: 468px 0;
  }
`;

const SkeletonBox = styled.div<{ width: string; height: string; borderRadius: string }>`
  width: ${props => props.width};
  height: ${props => props.height};
  border-radius: ${props => props.borderRadius};
  background: ${props => props.theme.cardBackground};
  background-image: linear-gradient(
    to right,
    ${props => props.theme.cardBackground} 0%,
    ${props => props.theme.hoverBackground} 20%,
    ${props => props.theme.cardBackground} 40%,
    ${props => props.theme.cardBackground} 100%
  );
  background-repeat: no-repeat;
  background-size: 800px 100%;
  animation: ${shimmer} 1.5s linear infinite;
`;

const SkeletonContainer = styled.div<{ gap: string }>`
  display: flex;
  flex-direction: column;
  gap: ${props => props.gap};
  width: 100%;
`;

export const SkeletonLoader = ({
  width = '100%',
  height = '40px',
  borderRadius = '8px',
  rows = 1,
  gap = '12px'
}: SkeletonLoaderProps) => {
  if (rows === 1) {
    return <SkeletonBox width={width} height={height} borderRadius={borderRadius} />;
  }

  return (
    <SkeletonContainer gap={gap}>
      {Array.from({ length: rows }).map((_, index) => (
        <SkeletonBox key={index} width={width} height={height} borderRadius={borderRadius} />
      ))}
    </SkeletonContainer>
  );
};

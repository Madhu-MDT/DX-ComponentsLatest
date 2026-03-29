import { Flex, defaultThemeProp } from '@pega/cosmos-react-core';
import styled, { css, keyframes } from 'styled-components';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

interface CalculatorContainerProps {
  gradientColor1?: string;
  gradientColor2?: string;
}

export const CalculatorContainer = styled.div<CalculatorContainerProps>(({ theme, gradientColor1, gradientColor2 }) => {
  const defaultLight = 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
  const defaultDark = 'linear-gradient(135deg, #bff4d7ff 0%, #99bbc3ff 100%)';

  let background = theme.base.palette['app-background'] === '#ffffff' ? defaultLight : defaultDark;

  if (gradientColor1 && gradientColor2) {
    background = `linear-gradient(135deg, ${gradientColor1} 0%, ${gradientColor2} 100%)`;
  }

  return css`
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
    font-family: 'Inter', sans-serif;
    background: ${background};
    border-radius: 1.5rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    padding: 1.5rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    animation: ${fadeIn} 0.5s ease-out;
  `;
});
CalculatorContainer.defaultProps = defaultThemeProp;

export const Display = styled.div(() => {
  return css`
    background: rgba(236, 240, 243, 0.6);
    padding: 1.5rem;
    border-radius: 1rem;
    text-align: right;
    margin-bottom: 1.5rem;
    box-shadow:
      inset 6px 6px 12px #b8b9be,
      inset -6px -6px 12px #ffffff;
    min-height: 140px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    border: 1px solid rgba(255, 255, 255, 0.4);
  `;
});
Display.defaultProps = defaultThemeProp;

export const PreviousOperation = styled.div`
  color: #888;
  font-size: 0.9rem;
  min-height: 1.2rem;
  margin-bottom: 0.5rem;
`;

export const CurrentInput = styled.div(
  ({ theme }) => css`
    color: ${theme.base.palette['foreground-color'] || 'inherit'};
    font-size: 2rem;
    font-weight: 700;
    word-break: break-all;
    line-height: 1.2;
  `,
);
CurrentInput.defaultProps = defaultThemeProp;

export const Keypad = styled.div<{ isScientific: boolean }>`
  display: grid;
  grid-template-columns: ${(props) => (props.isScientific ? 'repeat(6, 1fr)' : 'repeat(4, 1fr)')};
  gap: 0.8rem;
  transition: all 0.3s ease;
`;

export const StyledButton = styled.button<{
  variant?: string;
  isWide?: boolean;
}>`
  border: none;
  background: ${(props) => {
    switch (props.variant) {
      case 'primary':
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      case 'secondary':
        return 'rgba(0, 0, 0, 0.05)';
      case 'accent':
        return 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)';
      default:
        return 'rgba(255, 255, 255, 0.8)';
    }
  }};
  color: ${(props) => (props.variant === 'primary' ? 'white' : 'inherit')};
  padding: 1rem 0.5rem;
  border-radius: 0.8rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  grid-column: ${(props) => (props.isWide ? 'span 2' : 'auto')};

  /* Glassmorphism handling if default/secondary */
  ${(props) =>
    !props.variant &&
    css`
      background: rgba(255, 255, 255, 0.6);
      backdrop-filter: blur(5px);
    `}

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 14px rgba(0, 0, 0, 0.1);
    filter: brightness(0.95);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const ToggleWrapper = styled(Flex)`
  background: rgba(255, 255, 255, 0.5);
  padding: 0.25rem;
  border-radius: 2rem;
  position: relative;
`;

export const ToggleButton = styled.button<{ isActive: boolean }>`
  flex: 1;
  border: none;
  background: ${(props) => (props.isActive ? '#1bde4fff' : 'transparent')};
  color: ${(props) => (props.isActive ? '#333' : '#666')};
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${(props) => (props.isActive ? '0 2px 8px rgba(0,0,0,0.1)' : 'none')};

  &:hover {
    color: #333;
  }
`;

const dropIn = keyframes`
  0% { transform: translateY(-30px); opacity: 0; }
  70% { transform: translateY(5px); opacity: 1; }
  100% { transform: translateY(0); }
`;

export const AnimatedChar = styled.span`
  display: inline-block;
  animation: ${dropIn} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
`;

export const MemoryBar = styled(Flex)`
  margin-bottom: 0.5rem;
  padding: 0 0.5rem;
  gap: 0.5rem;
  justify-content: space-between;
`;

export const CalculatorHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  gap: 1rem;
`;

export const ScrollableTabs = styled.div`
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
  scrollbar-width: thin;
  &::-webkit-scrollbar {
    height: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }
`;

export const TabButton = styled.button<{ isActive: boolean }>`
  white-space: nowrap;
  border: none;
  background: ${(props) => (props.isActive ? '#667eea' : 'rgba(255,255,255,0.5)')};
  color: ${(props) => (props.isActive ? 'white' : '#444')};
  padding: 0.4rem 0.8rem;
  border-radius: 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${(props) => (props.isActive ? '#667eea' : 'rgba(255,255,255,0.7)')};
  }
`;

export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 1rem;
  backdrop-filter: blur(5px);
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

export const Label = styled.label`
  font-size: 0.85rem;
  color: #444;
  font-weight: 500;
`;

export const StyledInput = styled.input`
  padding: 0.6rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
  }
`;

export const StyledSelect = styled.select`
  padding: 0.6rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  font-family: inherit;
`;

export const ResultBox = styled.div`
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 0.5rem;
  font-weight: bold;
  color: #333;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
`;

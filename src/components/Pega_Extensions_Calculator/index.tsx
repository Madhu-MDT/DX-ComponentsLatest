import { useState, useEffect } from 'react';
import { withConfiguration, Flex, FormField, Button, Text } from '@pega/cosmos-react-core';
import { create, all } from 'mathjs';
import {
  CalculatorContainer,
  Display,
  PreviousOperation,
  CurrentInput,
  Keypad,
  StyledButton,
  AnimatedChar,
  MemoryBar,
  CalculatorHeader,
  ScrollableTabs,
  TabButton,
  FormContainer,
  FormGroup,
  Label,
  StyledInput,
  StyledSelect,
  ResultBox,
} from './styles';

import '../create-nonce';

// Initialize mathjs
const math = create(all, {});

type CalculatorProps = {
  getPConnect: any;
  label: string;
  value: string;
  validatemessage?: string;
  hideLabel: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  testId?: string;
  displayMode?: string;
  variant?: any;
  helperText?: string;
  gradientColor1?: string;
  gradientColor2?: string;
};

const MAIN_MODES = [
  { id: 'basic', label: 'Basic' },
  { id: 'scientific', label: 'Scientific' },
];

const EXTRA_MODES = [
  { id: 'algebra', label: 'Algebra' },
  { id: 'geometry', label: 'Geometry' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'finance', label: 'Finance' },
  { id: 'converter', label: 'Converter' },
  { id: 'ai', label: 'AI Solver' },
];

export const PegaExtensionsCalculator = (props: CalculatorProps) => {
  const {
    value,
    getPConnect,
    label,
    hideLabel,
    gradientColor1,
    gradientColor2,
    testId,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    validatemessage,

    helperText,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    disabled,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    readOnly,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    required,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    displayMode,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    variant
  } = props;

  const pConn = getPConnect();
  const actions = pConn.getActionsApi();
  const propName = pConn.getStateProps().value;

  // Global State
  const [mode, setMode] = useState('basic');
  const [input, setInput] = useState('');
  const [previous, setPrevious] = useState('');
  const [clickedEquals, setClickedEquals] = useState(false);
  const [isRadians, setIsRadians] = useState(true);
  const [memory, setMemory] = useState<number>(0);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  // Algebra State
  const [algebraEq, setAlgebraEq] = useState('');

  // Geometry State
  const [geoShape, setGeoShape] = useState('circle');
  const [geoVal1, setGeoVal1] = useState('');
  const [geoVal2, setGeoVal2] = useState('');

  // Statistics State
  const [statsData, setStatsData] = useState('');

  // Finance State
  const [finPrincipal, setFinPrincipal] = useState('');
  const [finRate, setFinRate] = useState('');
  const [finTime, setFinTime] = useState('');

  // Converter State
  const [convVal, setConvVal] = useState('');
  const [convFrom, setConvFrom] = useState('m');
  const [convTo, setConvTo] = useState('ft');
  const [convType, setConvType] = useState('length');

  // Sync with Pega value
  useEffect(() => {
    if (value !== undefined && value !== null) setInput(value);
  }, [value]);

  // --- Core Calculator ---
  const handleNumber = (num: string) => {
    if (clickedEquals) {
      setInput(num);
      setClickedEquals(false);
    } else {
      setInput((prev) => (prev || '') + num);
    }
  };

  const handleOperator = (op: string) => {
    setPrevious(`${input || '0'} ${op}`);
    setInput('');
    setClickedEquals(false);
  };

  const calculate = () => {
    try {
      let expression = `${previous || ''} ${input || '0'}`;
      // Replace symbols for mathjs
      expression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt');

      // Handle degrees/radians for trig
      if (!isRadians) {
        // Logic for degrees conversion would go here if extending mathjs config
      }

      const result = math.evaluate(expression);
      const resultStr = String(math.round(result, 8));

      setInput(resultStr);
      setPrevious('');
      setClickedEquals(true);

      if (propName) actions.updateFieldValue(propName, resultStr);
    } catch (e) {
      setInput('Error');
      setClickedEquals(true);
    }
  };

  const clear = () => {
    setInput('');
    setPrevious('');
    if (propName) actions.updateFieldValue(propName, '');
  };

  // --- Specific Solvers ---

  const solveAlgebra = () => {
    try {
      const node = math.simplify(algebraEq);
      setInput(node.toString());
      setAiResult(`Simplified: ${node.toString()}`);
    } catch (e) {
      setAiResult('Could not simplify');
    }
  };

  const solveGeometry = () => {
    try {
      const v1 = parseFloat(geoVal1);
      const v2 = parseFloat(geoVal2);
      let res = 0;
      if (geoShape === 'circle') {
        res = Math.PI * v1 * v1;
      } else if (geoShape === 'rectangle') {
        res = v1 * v2;
      } else if (geoShape === 'triangle') {
        res = 0.5 * v1 * v2;
      }
      setInput(res.toFixed(2));
      setAiResult(`Area: ${res.toFixed(2)}`);
    } catch (e) {
      setAiResult('Invalid Input');
    }
  };

  const solveStatistics = (type: string) => {
    try {
      const data = statsData
        .split(',')
        .map((n) => parseFloat(n.trim()))
        .filter((n) => !Number.isNaN(n));
      if (data.length === 0) throw new Error('No data');

      let res = 0;
      // Double casting to satisfy TS without changing mathjs types
      if (type === 'mean') res = math.mean(data) as unknown as number;
      if (type === 'median') res = math.median(data) as unknown as number;
      if (type === 'std') res = math.std(data) as unknown as number;
      if (type === 'max') res = math.max(data) as unknown as number;
      if (type === 'min') res = math.min(data) as unknown as number;

      setInput(res.toFixed(4));
      setAiResult(`${type.toUpperCase()}: ${res.toFixed(4)}`);
    } catch (e) {
      setAiResult('Invalid Data (comma separated)');
    }
  };

  const solveFinance = () => {
    try {
      const p = parseFloat(finPrincipal);
      const r = parseFloat(finRate) / 100;
      const t = parseFloat(finTime);
      const amount = p * (1 + r) ** t;
      const interest = amount - p;
      setInput(amount.toFixed(2));
      setAiResult(`Total: ${amount.toFixed(2)}, Interest: ${interest.toFixed(2)}`);
    } catch (e) {
      setAiResult('Error');
    }
  };

  const solveConverter = () => {
    try {
      const expr = `${convVal} ${convFrom} to ${convTo}`;
      const res = math.evaluate(expr);
      setInput(res.toString());
      setAiResult(res.toString());
    } catch (e) {
      setAiResult('Conversion Error');
    }
  };

  const simulateAI = () => {
    setAiResult('Analyzing...');
    setTimeout(() => {
      if (input.includes('+')) setAiResult('Addition combines two totals.');
      else if (input.includes('*')) setAiResult('Multiplication scales a number.');
      else setAiResult('This looks like a standard calculation. Use Basic mode for quick results.');
    }, 1000);
  };

  const simulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setMode('algebra');
      setAlgebraEq('2x + 5 - 3');
      setAiResult('Scanned from image: 2x + 5 - 3');
    }, 1500);
  };

  const scientificKeys = [
    { label: 'sin', action: () => handleNumber('sin(') },
    { label: 'cos', action: () => handleNumber('cos(') },
    { label: 'tan', action: () => handleNumber('tan(') },
    { label: 'log', action: () => handleNumber('log(') },
    { label: 'ln', action: () => handleNumber('log(') },
    { label: '(', action: () => handleNumber('(') },
    { label: ')', action: () => handleNumber(')') },
    { label: '^', action: () => handleOperator('^') },
    { label: '√', action: () => handleNumber('sqrt(') },
    { label: 'π', action: () => handleNumber('pi') },
  ];

  return (
    <Flex container={{ direction: 'column' }}>
      <FormField label={label} labelHidden={hideLabel} testId={testId} info={helperText}>
        <CalculatorContainer gradientColor1={gradientColor1} gradientColor2={gradientColor2}>
          <CalculatorHeader>
            <ScrollableTabs>
              {MAIN_MODES.map((m) => (
                <TabButton
                  key={m.id}
                  isActive={mode === m.id}
                  onClick={() => {
                    setMode(m.id);
                    setAiResult(null);
                  }}
                >
                  {m.label}
                </TabButton>
              ))}
              <TabButton
                isActive={!MAIN_MODES.find((m) => m.id === mode)}
                onClick={() => {
                  setMode('menu');
                  setAiResult(null);
                }}
              >
                More
              </TabButton>
            </ScrollableTabs>
          </CalculatorHeader>

          {/* Calculator Display */}
          {(mode === 'basic' || mode === 'scientific') && (
            <Display>
              <PreviousOperation>
                {mode === 'scientific' && (
                  <span style={{ marginRight: '10px', fontSize: '0.8em', color: '#666' }}>
                    {isRadians ? 'RAD' : 'DEG'}
                  </span>
                )}
                {previous}
              </PreviousOperation>
              <CurrentInput>
                {input ? input.split('').map((char, index) => <AnimatedChar key={index}>{char}</AnimatedChar>) : '0'}
              </CurrentInput>
            </Display>
          )}

          {/* Menu for Extra Modes */}
          {mode === 'menu' && (
            <FormContainer>
              <Text variant='h3'>Select Tool</Text>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {EXTRA_MODES.map((m) => (
                  <StyledButton
                    key={m.id}
                    variant='secondary'
                    onClick={() => {
                      setMode(m.id);
                      setAiResult(null);
                    }}
                    style={{ textAlign: 'center', fontSize: '0.9rem' }}
                  >
                    {m.label}
                  </StyledButton>
                ))}
              </div>
            </FormContainer>
          )}

          {/* Mode Body */}
          {(mode === 'basic' || mode === 'scientific') && (
            <>
              {mode === 'scientific' && (
                <MemoryBar container={{ justify: 'space-between' }}>
                  <StyledButton
                    onClick={() => setIsRadians(!isRadians)}
                    variant='secondary'
                    style={{ fontSize: '0.7rem', padding: '0.3rem' }}
                  >
                    {isRadians ? 'Deg' : 'Rad'}
                  </StyledButton>
                  <div style={{ display: 'flex', gap: '0.3rem' }}>
                    <StyledButton
                      onClick={() => setMemory(0)}
                      variant='secondary'
                      style={{ fontSize: '0.7rem', padding: '0.3rem' }}
                    >
                      MC
                    </StyledButton>
                    <StyledButton
                      onClick={() => setInput(String(memory))}
                      variant='secondary'
                      style={{ fontSize: '0.7rem', padding: '0.3rem' }}
                    >
                      MR
                    </StyledButton>
                    <StyledButton
                      onClick={() => setMemory(memory + parseFloat(input || '0'))}
                      variant='secondary'
                      style={{ fontSize: '0.7rem', padding: '0.3rem' }}
                    >
                      M+
                    </StyledButton>
                  </div>
                </MemoryBar>
              )}
              <Keypad isScientific={mode === 'scientific'}>
                {mode === 'scientific' &&
                  scientificKeys.map((k) => (
                    <StyledButton key={k.label} onClick={k.action} variant='secondary'>
                      {k.label}
                    </StyledButton>
                  ))}
                <StyledButton onClick={clear} variant='accent'>
                  AC
                </StyledButton>
                <StyledButton onClick={() => setInput((prev) => (prev || '').slice(0, -1))} variant='secondary'>
                  DEL
                </StyledButton>
                <StyledButton onClick={() => handleOperator('%')} variant='secondary'>
                  %
                </StyledButton>
                <StyledButton onClick={() => handleOperator('/')} variant='secondary'>
                  ÷
                </StyledButton>

                <StyledButton onClick={() => handleNumber('7')}>7</StyledButton>
                <StyledButton onClick={() => handleNumber('8')}>8</StyledButton>
                <StyledButton onClick={() => handleNumber('9')}>9</StyledButton>
                <StyledButton onClick={() => handleOperator('*')} variant='secondary'>
                  ×
                </StyledButton>

                <StyledButton onClick={() => handleNumber('4')}>4</StyledButton>
                <StyledButton onClick={() => handleNumber('5')}>5</StyledButton>
                <StyledButton onClick={() => handleNumber('6')}>6</StyledButton>
                <StyledButton onClick={() => handleOperator('-')} variant='secondary'>
                  -
                </StyledButton>

                <StyledButton onClick={() => handleNumber('1')}>1</StyledButton>
                <StyledButton onClick={() => handleNumber('2')}>2</StyledButton>
                <StyledButton onClick={() => handleNumber('3')}>3</StyledButton>
                <StyledButton onClick={() => handleOperator('+')} variant='secondary'>
                  +
                </StyledButton>

                {mode === 'scientific' && (
                  <>
                    <StyledButton onClick={() => handleNumber('e')} variant='secondary'>
                      e
                    </StyledButton>
                    <StyledButton onClick={() => handleNumber('pi')} variant='secondary'>
                      π
                    </StyledButton>
                  </>
                )}

                <StyledButton onClick={() => handleNumber('0')} isWide={mode !== 'scientific'}>
                  0
                </StyledButton>
                <StyledButton onClick={() => handleNumber('.')}>.</StyledButton>
                <StyledButton onClick={calculate} variant='primary'>
                  =
                </StyledButton>
              </Keypad>
            </>
          )}

          {mode === 'algebra' && (
            <FormContainer>
              <Text variant='h3'>Algebra Solver</Text>
              <FormGroup>
                <Label>Expression</Label>
                <StyledInput
                  value={algebraEq}
                  onChange={(e) => setAlgebraEq(e.target.value)}
                  placeholder='e.g. 2x + 5'
                />
              </FormGroup>
              <Flex container={{ gap: 1 }}>
                <Button onClick={solveAlgebra} variant='primary'>
                  Simplify
                </Button>
                <Button onClick={() => setAiResult('Solving equations requires full license.')}>Solve for x</Button>
              </Flex>
              {aiResult && <ResultBox>{aiResult}</ResultBox>}
            </FormContainer>
          )}

          {mode === 'geometry' && (
            <FormContainer>
              <Text variant='h3'>Geometry</Text>
              <FormGroup>
                <Label>Shape</Label>
                <StyledSelect value={geoShape} onChange={(e) => setGeoShape(e.target.value)}>
                  <option value='circle'>Circle</option>
                  <option value='rectangle'>Rectangle</option>
                  <option value='triangle'>Triangle</option>
                </StyledSelect>
              </FormGroup>
              <FormGroup>
                <Label>{geoShape === 'circle' ? 'Radius' : 'Width/Base'}</Label>
                <StyledInput type='number' value={geoVal1} onChange={(e) => setGeoVal1(e.target.value)} />
              </FormGroup>
              {geoShape !== 'circle' && (
                <FormGroup>
                  <Label>{geoShape === 'triangle' ? 'Height' : 'Height/Length'}</Label>
                  <StyledInput type='number' value={geoVal2} onChange={(e) => setGeoVal2(e.target.value)} />
                </FormGroup>
              )}
              <Button onClick={solveGeometry} variant='primary'>
                Calculate Area
              </Button>
              {aiResult && <ResultBox>{aiResult}</ResultBox>}
            </FormContainer>
          )}

          {mode === 'statistics' && (
            <FormContainer>
              <Text variant='h3'>Statistics</Text>
              <FormGroup>
                <Label>Data Points (comma separated)</Label>
                <StyledInput
                  value={statsData}
                  onChange={(e) => setStatsData(e.target.value)}
                  placeholder='1, 2, 3, 4, 5'
                />
              </FormGroup>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <Button onClick={() => solveStatistics('mean')} variant='secondary'>
                  Mean
                </Button>
                <Button onClick={() => solveStatistics('median')} variant='secondary'>
                  Median
                </Button>
                <Button onClick={() => solveStatistics('std')} variant='secondary'>
                  Std Dev
                </Button>
                <Button onClick={() => solveStatistics('max')} variant='secondary'>
                  Max
                </Button>
              </div>
              {aiResult && <ResultBox>{aiResult}</ResultBox>}
            </FormContainer>
          )}

          {mode === 'finance' && (
            <FormContainer>
              <Text variant='h3'>Compound Interest</Text>
              <FormGroup>
                <Label>Principal</Label>
                <StyledInput
                  type='number'
                  value={finPrincipal}
                  onChange={(e) => setFinPrincipal(e.target.value)}
                  placeholder='0.00'
                />
              </FormGroup>
              <FormGroup>
                <Label>Annual Rate (%)</Label>
                <StyledInput
                  type='number'
                  value={finRate}
                  onChange={(e) => setFinRate(e.target.value)}
                  placeholder='5.0'
                />
              </FormGroup>
              <FormGroup>
                <Label>Time (Years)</Label>
                <StyledInput
                  type='number'
                  value={finTime}
                  onChange={(e) => setFinTime(e.target.value)}
                  placeholder='10'
                />
              </FormGroup>
              <Button onClick={solveFinance} variant='primary'>
                Calculate Growth
              </Button>
              {aiResult && <ResultBox>{aiResult}</ResultBox>}
            </FormContainer>
          )}

          {mode === 'converter' && (
            <FormContainer>
              <Text variant='h3'>Unit Converter</Text>
              <Button variant='link' onClick={() => setConvType(convType === 'length' ? 'mass' : 'length')}>
                Switch to {convType === 'length' ? 'Mass' : 'Length'}
              </Button>
              <Flex container={{ gap: 1, alignItems: 'center' }}>
                <StyledInput
                  type='number'
                  value={convVal}
                  onChange={(e) => setConvVal(e.target.value)}
                  placeholder='1'
                  style={{ width: '80px' }}
                />
                <StyledSelect value={convFrom} onChange={(e) => setConvFrom(e.target.value)}>
                  {convType === 'length' ? (
                    <>
                      <option value='m'>m</option>
                      <option value='ft'>ft</option>
                      <option value='in'>in</option>
                      <option value='km'>km</option>
                      <option value='mi'>mi</option>
                    </>
                  ) : (
                    <>
                      <option value='kg'>kg</option>
                      <option value='lb'>lb</option>
                      <option value='oz'>oz</option>
                      <option value='g'>g</option>
                    </>
                  )}
                </StyledSelect>
                <Text>to</Text>
                <StyledSelect value={convTo} onChange={(e) => setConvTo(e.target.value)}>
                  {convType === 'length' ? (
                    <>
                      <option value='m'>m</option>
                      <option value='ft'>ft</option>
                      <option value='in'>in</option>
                      <option value='km'>km</option>
                      <option value='mi'>mi</option>
                    </>
                  ) : (
                    <>
                      <option value='kg'>kg</option>
                      <option value='lb'>lb</option>
                      <option value='oz'>oz</option>
                      <option value='g'>g</option>
                    </>
                  )}
                </StyledSelect>
              </Flex>
              <Button onClick={solveConverter} variant='primary'>
                Convert
              </Button>
              {aiResult && <ResultBox>{aiResult}</ResultBox>}
            </FormContainer>
          )}

          {mode === 'ai' && (
            <FormContainer>
              <Text variant='h3'>AI Math Assistant</Text>
              {isScanning ? (
                <div
                  style={{
                    padding: '2rem',
                    textAlign: 'center',
                    background: '#000',
                    color: '#fff',
                    borderRadius: '1rem',
                  }}
                >
                  Scanning Camera Feed...
                </div>
              ) : (
                <Button onClick={simulateScan} variant='primary'>
                  Scan Problem (Camera)
                </Button>
              )}
              <Text style={{ marginTop: '1rem' }}>Or ask a question:</Text>
              <StyledInput
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type math question...'
              />
              <Flex container={{ gap: 1 }} style={{ marginTop: '1rem' }}>
                <Button onClick={simulateAI} variant='secondary'>
                  Explain Concept
                </Button>
                <Button onClick={() => setAiResult('Solving...')} variant='primary'>
                  Solve
                </Button>
              </Flex>
              {aiResult && <ResultBox>{aiResult}</ResultBox>}
            </FormContainer>
          )}
        </CalculatorContainer>
      </FormField>
    </Flex>
  );
};

export default withConfiguration(PegaExtensionsCalculator);

import {
  FieldValueList,
  Text,
  EmailDisplay,
  PhoneDisplay,
  URLDisplay,
  withConfiguration
} from '@pega/cosmos-react-core';
import Marquee from 'react-fast-marquee';
import type { PConnFieldProps } from './PConnProps';
// import './create-nonce';
import StyledPegaMarqueeMarqueeWrapper from './styles';
// import i18next from 'i18next';
// import './i18n.js';
// import { useTranslation } from 'react-i18next';
// import C11nEnv from '@pega/pcore-pconnect-typedefs/interpreter/c11n-env';

// interface for props
interface PegaMarqueeMarqueeProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here

  isTableFormatter?: boolean;
  formatter: string;
  variant?: any;
  direction?: 'left' | 'right' | 'up' | 'down';
  fontColor?: string;
  fontWeight?: string;
  fontstyle?: string;
  gradient?: boolean;
  gradientColor?: string;
  gradientWidth?: number;
  loop?: number;
  speed?: number;
  delay?: number;
  placeholder?: string;
  pauseOnClick?: boolean;
  pauseOnHover?: boolean;
  fontsize?: string;

  getPConnect: any;
}

// interface for StateProps object
// interface StateProps {
// value: string;
// hasSuggestions: boolean;
// }

export const formatExists = (formatterVal: string) => {
  const formatterValues = [
    'TextInput',
    'WorkStatus',
    'RichText',
    'Email',
    'Phone',
    'URL',
    'Operator'
  ];
  let isformatter = false;
  if (formatterValues.includes(formatterVal)) {
    isformatter = true;
  }
  return isformatter;
};

export const textFormatter = (formatter: string, value: string) => {
  let displayComponent: any = null;
  switch (formatter) {
    case 'TextInput': {
      displayComponent = value;
      break;
    }
    case 'Email': {
      displayComponent = <EmailDisplay value={value} displayText={value} variant='link' />;
      break;
    }
    case 'Phone': {
      displayComponent = <PhoneDisplay value={value} variant='link' />;
      break;
    }
    case 'URL': {
      displayComponent = (
        <URLDisplay target='_blank' value={value} displayText={value} variant='link' />
      );
      break;
    }
    // no default
  }
  return displayComponent;
};

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaMarqueeMarquee(props: PegaMarqueeMarqueeProps) {
  const {
    value,
    placeholder,
    displayMode,
    label,
    hideLabel = false,
    isTableFormatter = false,
    variant = 'inline',
    direction = 'left',
    fontWeight = 'bold',
    fontColor = '#000000',
    fontstyle = 'normal',
    gradient = false,
    gradientColor = '#000000',
    gradientWidth = 200,
    loop = 0,
    speed = 100,
    delay = 0,
    fontsize = 'medium',
    pauseOnClick = false,
    pauseOnHover = false,
    getPConnect
  } = props;
  // const {t}=useTranslation();

  // placeholder = i18next.t('marqueeText', { ns: 'fields', lng: 'fr' });
const pConnectObject = getPConnect();
const localizedString = pConnectObject.getLocalizedValue(label);

  // const pConn = getPConnect();
  // const actions = pConn.getActionsApi();
  // const stateProps = pConn.getStateProps() as StateProps;
  // const propName: string = stateProps.value;
  const { formatter } = props;

  // const handleOnChange = (event: any) => {
  //  const { value: updatedValue } = event.target;
  //   actions.updateFieldValue(propName, updatedValue);
  // };

  if (displayMode === 'LABELS_LEFT' || displayMode === 'DISPLAY_ONLY') {
    let displayComp = value || <span aria-hidden='true'>&ndash;&ndash;</span>;
    if (isTableFormatter && formatExists(formatter)) {
      displayComp = textFormatter(formatter, value);
    }
    return displayMode === 'DISPLAY_ONLY' ? (
      <StyledPegaMarqueeMarqueeWrapper> {displayComp} </StyledPegaMarqueeMarqueeWrapper>
    ) : (
      <StyledPegaMarqueeMarqueeWrapper>
        <FieldValueList
          variant={hideLabel ? 'stacked' : variant}
          //  data-testid={testId}
          fields={[{ id: '1', name: hideLabel ? '' : label, value: displayComp }]}
        />
      </StyledPegaMarqueeMarqueeWrapper>
    );
  }

  if (displayMode === 'STACKED_LARGE_VAL') {
    const isValDefined = typeof value !== 'undefined' && value !== '';
    const val = isValDefined ? (
      <Text variant='h1' as='span'>
        {value}
      </Text>
    ) : (
      ''
    );
    return (
      <StyledPegaMarqueeMarqueeWrapper>
        <FieldValueList
          variant='stacked'
          // data-testid={testId}
          fields={[{ id: '2', name: hideLabel ? '' : label, value: val }]}
        />
      </StyledPegaMarqueeMarqueeWrapper>
    );
  }

  return (
    <StyledPegaMarqueeMarqueeWrapper>
      <Marquee
        speed={speed}
        delay={delay}
        direction={direction}
        pauseOnClick={pauseOnClick}
        pauseOnHover={pauseOnHover}
        gradient={gradient}
        gradientColor={gradientColor}
        gradientWidth={gradientWidth}
        loop={loop}
        style={{
          color: fontColor,
          fontWeight,
          fontStyle: fontstyle,
          fontSize: fontsize
        }}
      >
        {localizedString}
        {placeholder}
      </Marquee>
    </StyledPegaMarqueeMarqueeWrapper>
  );
}

export default withConfiguration(PegaMarqueeMarquee);

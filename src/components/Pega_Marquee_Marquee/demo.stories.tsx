/* eslint-disable react/jsx-no-useless-fragment */
// @ts-nocheck
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { stateProps, configProps } from './mock';

import PegaMarqueeMarquee from './index';
import { g } from '@storybook/theming/dist/create-77ee2cf0';

const meta: Meta<typeof PegaMarqueeMarquee> = {
  title: 'PegaMarqueeMarquee',
  component: PegaMarqueeMarquee,
  excludeStories: /.*Data$/
};

export default meta;
type Story = StoryObj<typeof PegaMarqueeMarquee>;

export const BasePegaMarqueeMarquee: Story = args => {
  const [value, setValue] = useState(configProps.value);

  const props = {
    value,
    hasSuggestions: configProps.hasSuggestions,

    getPConnect: () => ({
      getLocalizedValue: label => label, // Mock implementation for localization
      getStateProps: () => {
        return stateProps;
      },
      getActionsApi: () => {
        return {
          updateFieldValue: (propName, theValue) => {
            setValue(theValue);
          },
          triggerFieldChange: () => {
            /* nothing */
          }
        };
      },
      ignoreSuggestion: () => {
        /* nothing */
      },
      acceptSuggestion: () => {
        /* nothing */
      },
      setInheritedProps: () => {
        /* nothing */
      },
      resolveConfigProps: () => {
        /* nothing */
      }
    })
  };

  return (
    <>
      <PegaMarqueeMarquee {...props} {...args} />
    </>
  );
};

BasePegaMarqueeMarquee.args = {
  label: configProps.label,
  direction: configProps.direction,
  speed: configProps.speed,
  delay: configProps.delay,
  placeholder: configProps.placeholder,
  loop: configProps.loop,
  gradient: configProps.gradient,
  gradientColor: configProps.gradientColor,
  gradientWidth: configProps.gradientWidth,
  fontWeight: configProps.fontWeight,
  fontColor: configProps.fontColor,
  fontsize: configProps.fontsize,
  fontstyle: configProps.fontstyle,
  pauseOnClick: configProps.pauseOnClick,
  pauseOnHover: configProps.pauseOnHover,
  lng: configProps.lng,
  validatemessage: configProps.validatemessage
};

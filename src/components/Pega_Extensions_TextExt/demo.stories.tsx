/* eslint-disable react/jsx-no-useless-fragment */
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { stateProps, configProps } from './mock';

import PegaExtensionsTextExt from './index';

const meta: Meta<typeof PegaExtensionsTextExt> = {
  title: 'PegaExtensionsTextExt',
  component: PegaExtensionsTextExt,
  excludeStories: /.*Data$/,
};

export default meta;
type Story = StoryObj<typeof PegaExtensionsTextExt>;

export const BasePegaExtensionsTextExt: Story = (args: any) => {
  const [value, setValue] = useState(configProps.value);

  const props = {
    value,
    hasSuggestions: configProps.hasSuggestions,

    getPConnect: () => {
      return {
        getStateProps: () => {
          return stateProps;
        },
        getActionsApi: () => {
          return {
            updateFieldValue: (propName: string, theValue: any) => {
              setValue(theValue);
            },
            triggerFieldChange: () => {
              /* nothing */
            },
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
        },
      };
    },
  };

  return (
    <>
      <PegaExtensionsTextExt {...props} {...args} />
    </>
  );
};

BasePegaExtensionsTextExt.args = {
  label: configProps.label,
  color: configProps.color,
  helperText: configProps.helperText,
  placeholder: configProps.placeholder,
  testId: configProps.testId,
  readOnly: configProps.readOnly,
  disabled: configProps.disabled,
  required: configProps.required,
  status: configProps.status,
  hideLabel: configProps.hideLabel,
  displayMode: configProps.displayMode,
  validatemessage: configProps.validatemessage,
};

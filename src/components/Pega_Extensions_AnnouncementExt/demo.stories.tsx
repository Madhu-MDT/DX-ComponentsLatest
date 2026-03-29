/* eslint-disable react/jsx-no-useless-fragment */
// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react';

import PegaExtensionsAnnouncementExt from './index';

import configProps from './mock';

const meta: Meta<typeof PegaExtensionsAnnouncementExt> = {
  title: 'PegaExtensionsAnnouncementExt',
  component: PegaExtensionsAnnouncementExt,
  excludeStories: /.*Data$/,
};

export default meta;
type Story = StoryObj<typeof PegaExtensionsAnnouncementExt>;

if (!window.PCore) {
  window.PCore = {};
}

export const BasePegaExtensionsAnnouncementExt: Story = (args) => {
  window.PCore.getDataApiUtils = () => {
    return {
      getData: () => {
        return new Promise((resolve) => {
          resolve(worklistData);
        });
      },
      getDataAsync: () => {
        return new Promise((resolve) => {
          resolve(worklistData);
        });
      },
    };
  };

  const props = {
    ...configProps,
    getPConnect: () => {
      return {
        getValue: (value) => {
          return value;
        },
        getContextName: () => {
          return 'app/primary_1';
        },
        getLocalizedValue: (value) => {
          return value;
        },
        getActionsApi: () => {
          return {
            updateFieldValue: () => {
              /* nothing */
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
      <PegaExtensionsAnnouncementExt {...props} {...args} />
    </>
  );
};

BasePegaExtensionsAnnouncementExt.args = {
  header: configProps.header,
  description: configProps.description,
  color: configProps.color,
  datasource: configProps.datasource,
};

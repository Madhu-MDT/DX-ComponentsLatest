import type { Meta, StoryObj } from "@storybook/react";
import { PegaExtensionsCalculator } from "./index";

const meta: Meta<typeof PegaExtensionsCalculator> = {
  title: "Extensions/Calculator",
  component: PegaExtensionsCalculator,
  argTypes: {
    gradientColor1: { control: "color" },
    gradientColor2: { control: "color" },
  },
};

export default meta;
type Story = StoryObj<typeof PegaExtensionsCalculator>;

export const Default: Story = {
  args: {
    label: "Calculator",
    value: "",
    hideLabel: false,
    gradientColor1: "",
    gradientColor2: "",
  },
  render: (args) => {
    const pConnect = {
      getStateProps: () => ({ value: "value" }),
      getActionsApi: () => ({
        updateFieldValue: (prop: string, val: string) => {
          console.log(`Updated ${prop} to ${val}`);
        },
      }),
      ignoreIS: () => {},
    };
    return <PegaExtensionsCalculator {...args} getPConnect={() => pConnect} />;
  },
};

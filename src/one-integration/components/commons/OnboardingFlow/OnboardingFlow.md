# OnboardingFlow Component

The `OnboardingFlow` component is a reusable component that provides a collapsible card UI element.

## Preview

| ![OnboardingFlow Preview](./onboarding_flow.png) |
| :----------------------------------------------: |
|                _Onboarding Flow_                 |

## Props

The `OnboardingFlow` component accepts the following props:

| Prop              | Type                                   | Description                                               |
|-------------------|----------------------------------------|-----------------------------------------------------------|
| `currentStep`     | `number`                               | The current step in the onboarding flow.                  |
| `handleFlowNext`  | `() => void`                           | Function to handle moving to the next step in the flow.   |
| `handleFlowBack`  | `() => void`                           | Function to handle moving back to the previous step.      |
| `stepConfigs`     | `StepConfigType`                       | Configuration for each step in the onboarding flow.       |
| `StepConfigType`  | `{ min: number, max: number, stepDetails: Array<StepDetailsType> }` | Configuration for each step containing min and max values and step details.|
| `StepDetailsType` | `{ label: string, description: string, name: string, dataTestId: string }` | Details for each step containing label, description, name, and data test id.|


```typescript
  <OnboardingFlow
    currentStep={currentStep}
    handleFlowBack={handleFlowBack}
    handleFlowNext={handleFlowNext}
    stepConfigs={{
      min: 1,
      max: 3,
      stepDetails: [
        {
          label: 'Input Connection Details',
          description: 'Provide erp and environment information',
          name: 'input-connection',
          dataTestId: 'input-connection-step',
        },
        {
          label: 'Set-up ERP with PAT Installation',
          description: 'Fix settings and install necessary integration files',
          name: 'set-up-erp',
          dataTestId: 'set-up-erp-step',
        },
        {
          label: 'Validate Connection',
          description: 'Verify your setup with a quick ERP ping',
          name: 'verify-connections',
          dataTestId: 'verify-connections-step',
        },
      ],
    }}
  />
```

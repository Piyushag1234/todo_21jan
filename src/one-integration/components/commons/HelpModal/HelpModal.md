# HelpModal Component

The `HelpModal` component is a reusable component that provides a collapsible card UI element.

## Preview
|![HelpModal Preview](./help_modal.png) |
|:--:|
| *Help Modal* |


## Props

The `HelpModal` component accepts the following props:

| Prop              | Type                                      | Description                                    |
|-------------------|-------------------------------------------|------------------------------------------------|
| `helpUrl`         | `string`                                  | The URL for help information.                  |
| `title`           | `React.ReactNode`                         | The title to be displayed.                     |
| `isOpen`          | `boolean`                                 | Indicates whether the component is open.       |
| `onClose`         | `() => void`                              | Function to be called when closing the component.|
| `onMetricsTrack`  | `(eventName: string) => void` (optional)  | Function to track metrics, called with an event name parameter.|

```typescript
  <HelpModal
    isOpen={isHelpModalOpen}
    title={<div>Title</div>}
    helpUrl={'https://www.youtube.com/:id'}
    onClose={handleCloseHelpModal}
  />
```

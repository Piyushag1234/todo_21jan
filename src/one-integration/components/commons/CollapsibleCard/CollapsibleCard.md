# CollapsibleCard Component

The `CollapsibleCard` component is a reusable component that provides a collapsible card UI element.

## Preview
|![CollapsibleCard Preview](./collapsible_card_image.png) |
|:--:|
| *Collapsible Card* |


## Props

The `CollapsibleCard` component accepts the following props:

| Prop              | Type              | Description                                                                 |
| ----------------- | ----------------- | --------------------------------------------------------------------------- |
| defaultOpen       | boolean           | Determines whether the card is initially open or closed.                     |
| isCollapsible     | boolean           | Determines whether the card is collapsible.                                  |
| headerConfig      | object            | Configuration for the card header.                                           |
| dashedBorder      | boolean           | Determines whether the card has a dashed border.                             |
| children          | React.ReactNode  | The content of the card.                                                     |

The `headerConfig` object has the following properties:

| Prop      | Type              | Description                                                                 |
| --------- | ----------------- | --------------------------------------------------------------------------- |
| title     | string            | The title of the card header.                                               |
| subtitle  | string (optional) | The subtitle of the card header.                                            |
| iconStart | React.ReactNode (optional) | The icon to display at the start of the card header. |
| iconEnd   | React.ReactNode (optional) | The icon to display at the end of the card header.   |

```typescript
  <CollapsibleCard
    isCollapsible={false}
    defaultOpen
    headerConfig={SetUpERPStepConfig[SetUpERPStepEnum.DOWNLOAD_PACKAGE]}
  >
    <div>Content </div>
  </CollapsibleCard>
```

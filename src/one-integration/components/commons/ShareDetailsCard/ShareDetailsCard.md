# ShareDetailsCard Component

The `ShareDetailsCard` component is a reusable component that provides a collapsible card UI element.

## Preview

| ![ShareDetailsCard Preview](./share_details_card.png) |
| :----------------------------------------------: |
|                *Share Details Card*                |

## Props

The `ShareDetailsCard` component accepts the following props:

| Prop      | Type                         | Description                               |
|-----------|------------------------------|-------------------------------------------|
| `title`   | `string`                     | The main title.                           |
| `subtitle`| `string` (optional)          | An optional subtitle.                     |
| `label`   | `string`                     | The label associated with the input.      |
| `onChange`| `(value: string) => void`    | Function called when the value changes.  |
| `onShare` | `() => void`                 | Function called when the share action is triggered. |


```typescript
  <ShareDetailsCard
    title='ERP Configuration updated'
    subtitle='Validate completion by sharing the following detail with us '
    label='Status HTTP Response'
    onChange={onChangeErpConfigStatus}
    onShare={onShareErpConfig}
  />
```

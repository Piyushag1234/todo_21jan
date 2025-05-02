# ShowSecretCodes Component

The `ShowSecretCodes` component is a reusable component that provides a collapsible card UI element.

## Preview

| ![ShowSecretCodes Preview](./show_secret_code.png) |
| :----------------------------------------------: |
|                *Show Secret Code Component*                |

## Props

The `ShowSecretCodes` component accepts the following props:

| Prop           | Type                       | Description                                          |
|----------------|----------------------------|------------------------------------------------------|
| `title`        | `string`                   | The main title.                                      |
| `subTitle`     | `React.ReactNode` (optional) | An optional subtitle.                               |
| `helpVideoUrl` | `string` (optional)        | The URL for a help video.                            |
| `secretCode`   | `string`                   | The secret code associated with the component.       |
| `purposeText`  | `string` (optional)        | An optional text describing the purpose of the component. |



```typescript
  <ShowSecretCodes
    title='ERP Configuration updated'
    subtitle='Validate completion by sharing the following detail with us '
    label='Status HTTP Response'
    onChange={onChangeErpConfigStatus}
    onShare={onShareErpConfig}
  />
```

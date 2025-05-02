# CustomFormBuilder Component

The `CustomFormBuilder` component is a reusable component that provides a editable form UI element.

## Preview

| ![CustomFormBuilder Preview](./custom_form_builder.png) |
| :-----------------------------------------------------: |
|               _Custom form builder Card_                |

## Props

The `CustomFormBuilder` component accepts the following props:

| Prop   | Type                       | Description                                                                                          |
| ------ | -------------------------- | ---------------------------------------------------------------------------------------------------- |
| config | FromBuilderGroupConfigType | Determines the ui of the form (_Note: FromBuilderGroupConfigType is taken from `@cleartax/mtsg-ui`)_ |

```typescript
<CustomFormBuilder
  config={[
    {
      groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
      groupName: 'ERP Connection Details',
      fieldConfig: [
        {
          id: `${CONNECTIONS_FORM_FIELDS.SERVER}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'Application Server',
        },
        {
          id: CONNECTIONS_FORM_FIELDS.SERVER,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_FORM_FIELDS.INSTANCE}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'Instance Number',
        },
        {
          id: CONNECTIONS_FORM_FIELDS.INSTANCE,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_FORM_FIELDS.SYSTEM_ID}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'System ID',
        },
        {
          id: CONNECTIONS_FORM_FIELDS.SYSTEM_ID,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
        },
        {
          id: `${CONNECTIONS_FORM_FIELDS.SAP_ROUTER}_label`,
          type: FormBuilderFieldType.CUSTOM,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          label: 'SAP Router',
        },
        {
          id: CONNECTIONS_FORM_FIELDS.SAP_ROUTER,
          type: FormBuilderFieldType.Text,
          groupId: CONNECTIONS_FORM_ID.DEV_ERP_CONNECTION,
          flexGrow: '2',
        },
      ],
    },
  ]}
>
  <div>Content</div>
</CustomFormBuilder>
```

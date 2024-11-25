# ClearDataBrowser Component Documentation 🚀

Data Browser is a comprehensive mfe designed to handle various configurations and interactions. It internally uses
tanstack table and tanstack query, do refer to the docs.

#### [Tanstack Table](https://tanstack.com/table/v8/docs/introduction) 📊
#### [Tanstack Query](https://tanstack.com/query/v4/docs/framework/react/overview) 🔍

(Yes we are using v4 of Tanstack query until we can upgrade to React 18 😭)

![data browser architecture](image.png)

### DataBroswerTableProps 📋

The DataBroswerTableProps interface defines the properties that can be passed to the DataBrowserTable component. Here’s
a brief overview of each prop:

- <kbd>sortable</kbd>: Optional boolean to enable sorting. (enabled by default)
- <kbd>tableConfig</kbd>: Ui table config. 🛠️
- <kbd>tableVariant</kbd>: Specifies which Tanstack table to use according to usecase (Virtualized by default)
- <kbd>customTimeComponent</kbd>: Optional React node for custom timer, fixed timestamp etc, next to actions. ⏰
- <kbd>customColumnConfig</kbd>: Manually defined columnConfig. Note that these columns would only appear after the
  columns fetched from BE, ie. to the right of columns from BE. These should be of ColumnDef type of tanstack, please
  refer below.
- <kbd>dataType</kbd>: Enum required for fetching table config.
- <kbd>tenant</kbd>: Tenant enum value.
- <kbd>downloadConfig</kbd>: config for download action, which is the default action.
- <kbd>preFilter</kbd>: Optional array of filters applied, which are visisble to user.
- <kbd>baseFilters</kbd>: Optional base filters, which are invisible to the user, but will be applied to each api call.
- <kbd>rls</kbd>: Row Level Security token. It should be passed down from parent, each product should implement rls in
  their own services and pass the token down to Data Browser.🔐
- <kbd>tableClassName</kbd>: Optional classname to be applied to the table(eg. if you want to apply unique border).
- <kbd>idempotentKey</kbd>: string to be passed as query param to query api calls.
- <kbd>reloadData</kbd>: boolean state to forcefully reload data in data (eg. Post ingestion there is usecase of updating the data) 🔄   
- <kbd>nativeFilterState</kbd>: Initial filter state if Native Filter Sidebar is being used.

```javascript
export interface DataBroswerTableProps {
  sortable?: boolean;
  tableVariant?: TableVariant;
  tableConfig: TableUiConfig;
  customTimeComponent?: React.ReactNode;
  customColumnConfig?: ColumnDef<any>[];
  dataType: UITableConfigDataTypeEnum;
  tenant?: Tenant;
  downloadConfig?: DownloadConfig;
  preFilter?: FilterInterface[];
  baseFilters?: FilterInterface[];
  rls?: RlsTokenInterface;
  tableClassName?: string;
  idempotentKey?: string;
  reloadData?: boolean;
  nativeFilterState?: FitlerStateType;
}
```

---

### Table UI Config ⚙️

Most of the props here are self-explanatory.

- <kbd>customRenderers </kbd>: accepts a map with key -> columnId and custom renderer for that column. (column context
  will be available) 🎨
- <kbd>aggTableCustomRenderer</kbd>: Same as above, for Aggregate Table.
- <kbd>columnResizeMode</kbd>: we take this from Tanstack and has 2 possible values.

```javascript
export interface TableUiConfig {
  showAggregateTable: boolean;
  showFilters: boolean;
  showNativeFilters?: boolean;
  showAppliedFilters: boolean;
  showActionDropdown?: boolean;
  actionConfig?: ActionConfig;
  customRenderers?: { [key: string]: (value: any) => JSX.Element | null };
  cellCustomRenderer?: (value: any) => JSX.Element | null;
  aggTableCustomRenderers?: { [key: string]: (value: any) => JSX.Element | null };
  loading?: LoadingProps;
  tableHeight?: string;
  columnResizeMode?: ColumnResizeMode;
}
```
Loading state props 

```javascript
export interface LoadingProps {
  loadingText: string;
  loadingSubtext: string;
}
```

```javascript
export type ColumnResizeMode = 'onChange' | 'onEnd';
```

Actions are also configurable.

```javascript
export interface ActionConfig {
  actionBtnText: string;
  actionBtnIcon: React.ForwardRefExoticComponent<any>;
  dropDownPosition: DropDownPosition;
  showTableActions: boolean;
  customTableActions: Action[];
}
```

```javascript
export interface Action {
  heading: string;
  position?: DropDownPosition;
  actions: ActionListType[];
  separator?: boolean;
}
```

```javascript
export declare type ActionListType = {
  subAction?: Action;
  icon?: React.ReactElement;
  label: string;
  secondaryLabel?: string;
  id: string;
  onActionClick?: (id: string, toggleDropDown?: () => void) => void;
  disabled?: boolean;
  disabledTooltip?: string;
};
```

---

### Table Variant 
Currently there are 2 variants of Data Browser Table, one is a basic table while the other is Virtualized.

```javascript
export enum TableVariant {
  Virtualized = 'VIRTUALIZED',
  Base = 'BASE',
}
```

### Custom Column Config 🧩

Data Browser will accept a custom column config which will appended to the **end** of the list of column configs
provided from BE. This column config has to be follow the type ColumnDef defined by tanstack. Please refer to the
[docs here](https://tanstack.com/table/v8/docs/guide/column-defs). Some examples are given.

<details>

<summary>Column Definition Example 📋 </summary>

```javascript
const defaultColumns: ColumnDef<Person>[] = [
  {
    accessorKey: 'firstName',
    id: 'firstName',
    header: 'First Name',
    cell: (info) => info.getValue(),
    footer: (props) => props.column.id,
    size: 180,
  },
  {
    accessorFn: (row) => row.lastName,
    id: 'lastName',
    cell: (info) => info.getValue(),
    header: () => <span>Last Name</span>,
    footer: (props) => props.column.id,
    size: 180,
  },
  {
    accessorKey: 'age',
    id: 'age',
    header: 'Age',
    footer: (props) => props.column.id,
    size: 180,
  },
  {
    accessorKey: 'visits',
    id: 'visits',
    header: 'Visits',
    footer: (props) => props.column.id,
    size: 180,
  },
  {
    accessorKey: 'status',
    id: 'status',
    header: 'Status',
    footer: (props) => props.column.id,
    size: 180,
  },
  {
    accessorKey: 'progress',
    id: 'progress',
    header: 'Profile Progress',
    footer: (props) => props.column.id,
    size: 180,
  },
];
```

</details>

---

### Download Config 📥

This is required for BE to push correct notification to **KRAMER**. Please discuss onStart and onFinish objects with
team. <kbd>metadata</kbd> can accept any type of object. Example

```javascript
const downloadConfig = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
};
```

### Filters 🔍

![filters](image-1.png)

A utility has been exposed for creating pre-filter and base-filters. The module name is
<samp>ClearDataBrowserUtils</samp>. It exposes a utility function _createFilterConfig()_ which takes the following
params and create a filter interface which Data Browser accepts.

1. lhsColName - column name for lhs filter
2. lhsColType - data type of lhs filter (optional)
3. comparisonOp: operator b/w lhs and rhs (please check comparison op list)
4. rhs val - value against lhs column
5. logical operator - for clubbing multiple filters (<kbd><samp>AND</samp></kbd> , <kbd><samp>OR</samp></kbd> only)

```javascript
const preFilter = createFilterConfig('voucherNumber', 'STRING', ComparisonOp.IN, '123', LogicalOp.AND);
```

---

![data browser overlook](image-2.png)

---

> [!NOTE] 
> Data Browser is still in development, props can change. 🚧

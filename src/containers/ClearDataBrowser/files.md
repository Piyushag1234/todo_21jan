DataBrowserClient
├── clients
│   └── api-wrapper
│       ├── index.tsx
│       └── types.ts
├── components
│   ├── Actions
│   │   ├── Actions.tsx
│   │   ├── config.test.tsx
│   │   ├── config.tsx
│   │   └── types.ts
│   ├── AppliedFilters
│   │   ├── AppliedFilterStyles.module.scss
│   │   └── AppliedFilters.tsx
│   ├── CustomColumnDrawer.tsx
│   ├── Datasource
│   ├── Header
│   │   ├── HeaderStyles.module.scss
│   │   ├── index.tsx
│   │   └── types.ts
│   ├── NativeFilterSidebar
│   │   ├── NativeFilterSidebar.module.scss
│   │   ├── createFilterConfig.test.ts
│   │   ├── createFilterConfig.ts
│   │   ├── filterFunctions.ts
│   │   ├── filterMapping.ts
│   │   ├── index.tsx
│   │   └── types.ts
│   ├── SortPanel
│   │   ├── SortOrdeButton.module.scss
│   │   ├── SortOrderButton.tsx
│   │   ├── SortOrderRow.tsx
│   │   ├── SortOrderRowPanel.tsx
│   │   ├── SortPanel.tsx
│   │   ├── SortPanelStyles.module.scss
│   │   ├── constants.ts
│   │   ├── utils.test.ts
│   │   └── utils.ts
│   └── tables
│       ├── AggregateTable
│       │   ├── AggregateTable.tsx
│       │   ├── AggregateTableContainer.tsx
│       │   └── types.ts
│       ├── DataTable
│       │   └── index.tsx
│       ├── TableContainer
│       │   ├── index.tsx
│       │   ├── types.ts
│       │   ├── utils.test.ts
│       │   └── utils.ts
│       ├── VirtualTable
│       │   ├── TableBody.tsx
│       │   ├── TableHeader.tsx
│       │   ├── TableResizer
│       │   │   ├── TableResizer.module.scss
│       │   │   └── TableResizer.tsx
│       │   ├── VirtualTablePin.tsx
│       │   ├── VirtualizedTable.tsx
│       │   └── types.ts
│       ├── WithQueryClient
│       │   └── VirtualTableProvider.tsx
│       └── types.ts
├── constants
│   ├── dateFormats.ts
│   └── errorCode.ts
├── files.md
├── filters
├── hooks
│   └── useDownload.ts
├── index.tsx
├── queries
│   ├── executeV2Controller.ts
│   ├── exportController.ts
│   ├── queryKeys.ts
│   ├── rlsTokenController.ts
│   └── tableV2Controller.ts
├── query
│   ├── QueryGenerator.ts
│   ├── orderBy.test.ts
│   ├── orderBy.ts
│   └── types.ts
├── renderer
│   ├── CustomRendererStyles.module.scss
│   ├── customRenderers.tsx
│   ├── index.tsx
│   ├── types.ts
│   └── utils.ts
├── state
│   ├── actions.ts
│   ├── index.tsx
│   ├── reducer.ts
│   └── types.ts
├── styles
│   ├── AggregateTableStyles.module.scss
│   ├── DataBrowserTableStyles.module.scss
│   └── DataTableStyles.module.scss
├── types
│   ├── AggregateOp.ts
│   ├── ArithmeticOp.ts
│   ├── Clause.ts
│   ├── ComparisonOp.ts
│   ├── ConditionalOp.ts
│   ├── Dialect.ts
│   ├── Direction.ts
│   ├── Expression.ts
│   ├── Field.ts
│   ├── LogicalOp.ts
│   ├── NotificationType.ts
│   ├── Operation.ts
│   ├── Source.ts
│   ├── Statement.ts
│   └── TemplateType.ts
├── utils
│   ├── errorUtils.test.ts
│   ├── errorUtils.ts
│   ├── expandableRowTableUtils.tsx
│   ├── filterUtils.test.ts
│   ├── filterUtils.ts
│   ├── generateUniqueId.test.ts
│   ├── generateUniqueId.ts
│   ├── index.test.ts
│   ├── index.ts
│   ├── logUtils.test.ts
│   ├── logUtils.ts
│   ├── notificationUtils.test.ts
│   ├── notificationUtils.ts
│   ├── queryUtils.ts
│   ├── tableConfigUtils.test.tsx
│   └── tableConfigUtils.tsx
└── views
    ├── Loading
    │   ├── LoadingState.module.scss
    │   └── LoadingState.tsx
    ├── NoResultsView.module.scss
    ├── NoResultsView.tsx
    └── TableLayout
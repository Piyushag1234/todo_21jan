import React from 'react';

export const TableIcon = (): JSX.Element => <div>TableIcon</div>;

export const DropDownMenu = ({ children }: { children: React.ReactNode }): JSX.Element => <div>{children}</div>;

export const DropDownPosition = {
  Bottom: 'bottom',
};

export const If = ({ condition, children }: { condition: boolean; children: React.ReactNode }): JSX.Element | null =>
  condition ? <div>{children}</div> : null;

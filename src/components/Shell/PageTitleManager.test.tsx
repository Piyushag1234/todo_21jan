import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PageTitleManager from './PageTitleManager';

const mockQuery: Record<string, string | string[]> = {};

jest.mock('@cleartax/ui-repo', () => ({
  useLocationQuery: () => ({ query: mockQuery }),
}));

jest.mock('@/components/Launchpad/Launchpad1Cards/constant', () => ({
  GL_RECON_TYPES: {
    IND_GL_VS_PR: 'IND_GL_VS_PR',
    IND_GL_VS_SR: 'IND_GL_VS_SR',
    IND_REV_GL_VS_SR: 'IND_REV_GL_VS_SR',
    IND_EXP_GL_VS_PR: 'IND_EXP_GL_VS_PR',
    IND_GL_VS_TDP: 'IND_GL_VS_TDP',
  },
  GL_RECON_LABEL_MAP: {
    IND_GL_VS_PR: 'Input Tax GL vs PR',
    IND_GL_VS_SR: 'Output Tax GL vs SR',
    IND_REV_GL_VS_SR: 'Revenue GL vs SR',
    IND_EXP_GL_VS_PR: 'Expense GL vs PR',
    IND_GL_VS_TDP: 'TDS Payable GL vs TDS Deductions',
  },
}));

jest.mock('@/components/DataBrowser/types', () => ({
  DataViewerViews: {
    TRIAL_BALANCE: 'trialBalance',
    GENERAL_LEDGER: 'generalLedger',
    PURCHASE_REGISTER: 'purchaseRegister',
    SALES_REGISTER: 'salesRegister',
  },
}));

const renderWithRouter = (path: string) => {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <PageTitleManager />
    </MemoryRouter>,
  );
};

describe('PageTitleManager', () => {
  afterEach(() => {
    document.title = '';
    Object.keys(mockQuery).forEach((key) => delete mockQuery[key]);
  });

  // --- High priority: Base route titles ---

  it('sets title to "GL Stream - LP1" for /gl-stream', () => {
    renderWithRouter('/gl-stream');
    expect(document.title).toBe('GL Stream - LP1');
  });

  it('sets title to "GL Stream - Data Browser" for /gl-stream/data-browser', () => {
    renderWithRouter('/gl-stream/data-browser');
    expect(document.title).toBe('GL Stream - Data Browser');
  });

  it('sets title to "GL Stream - Import History" for /gl-stream/import-history', () => {
    renderWithRouter('/gl-stream/import-history');
    expect(document.title).toBe('GL Stream - Import History');
  });

  it('sets title to "GL Stream - GL Config" for /gl-stream/gl-config', () => {
    renderWithRouter('/gl-stream/gl-config');
    expect(document.title).toBe('GL Stream - GL Config');
  });

  // --- High priority: Reconciliation type-specific titles ---

  it.each([
    ['IND_GL_VS_PR', 'Input Tax GL vs PR'],
    ['IND_GL_VS_SR', 'Output Tax GL vs SR'],
    ['IND_EXP_GL_VS_PR', 'Expense GL vs PR'],
    ['IND_REV_GL_VS_SR', 'Revenue GL vs SR'],
    ['IND_GL_VS_TDP', 'TDS Payable GL vs TDS Deductions'],
  ])('sets title for reconType=%s to "GL Stream - %s"', (reconType, expectedTitle) => {
    mockQuery.reconType = reconType;
    renderWithRouter('/gl-stream/reconciliation');
    expect(document.title).toBe(`GL Stream - ${expectedTitle}`);
  });

  // --- High priority: Data Browser view-specific titles ---

  it.each([
    ['trialBalance', 'Trial Balance'],
    ['generalLedger', 'General Ledger'],
    ['purchaseRegister', 'Purchase Register'],
    ['salesRegister', 'Sales Register'],
  ])('sets title for view=%s to "GL Stream - %s"', (view, expectedTitle) => {
    mockQuery.view = view;
    renderWithRouter('/gl-stream/data-browser');
    expect(document.title).toBe(`GL Stream - ${expectedTitle}`);
  });

  // --- High priority: Cleanup on unmount ---

  it('resets title to "GL Stream" on unmount', () => {
    const { unmount } = renderWithRouter('/gl-stream/data-browser');
    expect(document.title).toBe('GL Stream - Data Browser');
    unmount();
    expect(document.title).toBe('GL Stream');
  });

  // --- Medium priority: Fallback edge cases ---

  it('falls back to "Reconciliation" for unknown reconType', () => {
    mockQuery.reconType = 'UNKNOWN_TYPE';
    renderWithRouter('/gl-stream/reconciliation');
    expect(document.title).toBe('GL Stream - Reconciliation');
  });

  it('falls back to "Data Browser" for unknown view', () => {
    mockQuery.view = 'unknownView';
    renderWithRouter('/gl-stream/data-browser');
    expect(document.title).toBe('GL Stream - Data Browser');
  });

  it('falls back to "GL Stream" for unknown route path', () => {
    renderWithRouter('/gl-stream/unknown-page');
    expect(document.title).toBe('GL Stream');
  });

  // --- Medium priority: Array query params ---

  it('uses first value when reconType is an array', () => {
    mockQuery.reconType = ['IND_GL_VS_PR', 'IND_GL_VS_SR'];
    renderWithRouter('/gl-stream/reconciliation');
    expect(document.title).toBe('GL Stream - Input Tax GL vs PR');
  });

  it('uses first value when view is an array', () => {
    mockQuery.view = ['trialBalance', 'generalLedger'];
    renderWithRouter('/gl-stream/data-browser');
    expect(document.title).toBe('GL Stream - Trial Balance');
  });
});

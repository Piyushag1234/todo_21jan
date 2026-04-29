import { TableRowData } from '../../types';

export const flattenHierarchyData = (apiResponse: any): TableRowData[] => {
  const flattenedData: TableRowData[] = [];

  const data = apiResponse?.workspaceNodes || apiResponse?.data || apiResponse?.businesses || apiResponse?.hierarchy || [];

  data.forEach((workspace: any) => {
    if (workspace.organisations && Array.isArray(workspace.organisations)) {
      workspace.organisations.forEach((org: any) => {
        const pans = org.pans || [];
        pans.forEach((pan: any) => {
          const panRow: TableRowData = {
            key: pan.id || pan.identifier,
            nodeId: pan.id || pan.identifier,
            nodeType: pan.nodeType || 'PAN',
            name: pan.name || pan.identifier,
            pan: pan.pan || pan.identifier,
            gstin: undefined,
            branchCode: undefined,
            dataType: pan.type || 'PAN',
            mappings: pan.mapping || pan.mappings,
            children: [],
          };

          if (pan.gstins && Array.isArray(pan.gstins)) {
            panRow.children = pan.gstins.map((gstin: any) => {
              const gstinRow: TableRowData = {
                key: gstin.id || gstin.identifier,
                nodeId: gstin.id || gstin.identifier,
                nodeType: gstin.nodeType || 'GSTIN',
                name: gstin.name || gstin.identifier,
                pan: pan.pan || pan.identifier,
                gstin: gstin.gstin || gstin.identifier,
                branchCode: undefined,
                dataType: gstin.type || 'GSTIN',
                mappings: gstin.mapping || gstin.mappings,
                children: [],
              };

              if (gstin.branches && Array.isArray(gstin.branches) && gstin.branches.length > 0) {
                gstinRow.children = gstin.branches.map((branch: any) => ({
                  key: branch.id || branch.identifier,
                  nodeId: branch.id || branch.identifier,
                  nodeType: branch.nodeType || 'BRANCH',
                  name: branch.name || branch.identifier,
                  pan: pan.pan || pan.identifier,
                  gstin: gstin.gstin || gstin.identifier,
                  branchCode: branch.name || branch.identifier,
                  dataType: branch.type || 'BRANCH',
                  mappings: branch.mapping || branch.mappings,
                  children: undefined,
                }));
              }

              return gstinRow;
            });
          }

          flattenedData.push(panRow);
        });
      });
    }
  });

  return flattenedData;
};

export const filterHierarchyData = (items: TableRowData[], searchText: string): TableRowData[] => {
  if (!searchText) return items;

  const lowerSearch = searchText.toLowerCase();

  const filterRecursive = (itemList: TableRowData[]): TableRowData[] => {
    return itemList
      .filter(
        (item) =>
          item.name.toLowerCase().includes(lowerSearch) ||
          item.pan?.toLowerCase().includes(lowerSearch) ||
          item.gstin?.toLowerCase().includes(lowerSearch) ||
          item.branchCode?.toLowerCase().includes(lowerSearch) ||
          item.dataType?.toLowerCase().includes(lowerSearch)
      )
      .map((item) => ({
        ...item,
        children: item.children && item.children.length > 0 ? filterRecursive(item.children) : undefined,
      }));
  };

  return filterRecursive(items);
};

import React, { useEffect, useState, useMemo } from 'react';
import { Table, Input, Button, Space, Drawer, Form, Modal, message, Spin, Empty } from 'antd';
import { SearchOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { ColumnsType } from 'antd/es/table';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import * as Styles from './styles.module.scss';

interface BusinessNode {
  nodeId: string;
  nodeType: string;
  nodeName: string;
  pan?: string;
  gstin?: string;
  branchCode?: string;
  dataType: string;
  mappings?: Record<string, any>;
  children?: BusinessNode[];
}

interface TableRowData {
  key: string;
  nodeId: string;
  nodeType: string;
  name: string;
  pan?: string;
  gstin?: string;
  branchCode?: string;
  dataType: string;
  mappings?: Record<string, any>;
  children?: TableRowData[];
}

const API_BASE_URL = '/api/recon/ultimatum/public/business_hierarchy/v2';

const BusinessMapping: React.FC = () => {
  const [allData, setAllData] = useState<TableRowData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [editingRecord, setEditingRecord] = useState<TableRowData | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchBusinessHierarchy();
  }, []);

  const fetchBusinessHierarchy = async () => {
    try {
      setLoading(true);
      setError(null);

      const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
      const orgId = sessionStorage.getItem('orgId') ?? '';

      const response = await AxiosInstance.get(API_BASE_URL, {
        headers: {
          'x-clear-node-id': workspaceId,
          'x-clear-node-type': 'WORKSPACE',
          'x-cleartax-country': 'in',
          'x-cleartax-orgunit': orgId,
          'x-cleartax-product': 'GL_STREAM',
          'x-cleartax-source': 'APPCLEAR',
          'x-organisation-id': orgId,
          'x-workspace-id': workspaceId,
          'x-recon-mode': 'GL_STREAM',
        },
      });

      console.log('API Response:', response.data);

      // Extract workspaceNodes from the response
      let data = response.data?.workspaceNodes || response.data?.data || response.data?.businesses || response.data?.hierarchy || [];

      console.log('Extracted data:', data);

      // Flatten the nested structure: Workspace -> Organisations (PANs) -> GSTINs -> Branches
      const flattenedData: TableRowData[] = [];

      data.forEach((workspace: any) => {
        if (workspace.organisations && Array.isArray(workspace.organisations)) {
          workspace.organisations.forEach((pan: any) => {
            const panRow: TableRowData = {
              key: pan.id,
              nodeId: pan.id,
              nodeType: pan.nodeType,
              name: pan.name || pan.identifier,
              pan: pan.pan,
              gstin: undefined,
              branchCode: undefined,
              dataType: pan.type,
              mappings: pan.mappings,
              children: [],
            };

            // Add GSTINs as children
            if (pan.gstins && Array.isArray(pan.gstins)) {
              panRow.children = pan.gstins.map((gstin: any) => {
                const gstinRow: TableRowData = {
                  key: gstin.id,
                  nodeId: gstin.id,
                  nodeType: gstin.nodeType,
                  name: gstin.name || gstin.identifier,
                  pan: pan.pan,
                  gstin: gstin.gstin || gstin.identifier,
                  branchCode: undefined,
                  dataType: gstin.type,
                  mappings: gstin.mappings,
                  children: [],
                };

                // Add branches as children of GSTIN
                if (gstin.branches && Array.isArray(gstin.branches) && gstin.branches.length > 0) {
                  gstinRow.children = gstin.branches.map((branch: any) => ({
                    key: branch.id,
                    nodeId: branch.id,
                    nodeType: branch.nodeType,
                    name: branch.name,
                    pan: pan.pan,
                    gstin: gstin.gstin || gstin.identifier,
                    branchCode: branch.name,
                    dataType: branch.type,
                    mappings: branch.mappings,
                    children: undefined,
                  }));
                }

                return gstinRow;
              });
            }

            flattenedData.push(panRow);
          });
        }
      });

      console.log('Flattened data:', flattenedData);
      setAllData(flattenedData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch data';
      setError(errorMessage);
      message.error('Failed to load business hierarchy data');
      console.error('Error fetching business hierarchy:', err);
    } finally {
      setLoading(false);
    }
  };

  const transformWorkspaceNodes = (nodes: any[] | undefined): TableRowData[] | undefined => {
    if (!nodes || !Array.isArray(nodes) || nodes.length === 0) {
      return undefined;
    }

    return nodes.map((node: any) => ({
      key: node.nodeId,
      nodeId: node.nodeId,
      nodeType: node.nodeType,
      name: node.nodeName || node.name || node.nodeType,
      pan: node.pan,
      gstin: node.gstin,
      branchCode: node.branchCode,
      dataType: node.type || node.dataType,
      mappings: node.mappings,
      children: transformWorkspaceNodes(node.subWorkspaces || node.children),
    }));
  };

  const filteredData = useMemo(() => {
    if (!searchText) return allData;

    const lowerSearch = searchText.toLowerCase();

    const filterRecursive = (items: TableRowData[]): TableRowData[] => {
      return items
        .filter(
          (item) =>
            item.name.toLowerCase().includes(lowerSearch) ||
            item.pan?.toLowerCase().includes(lowerSearch) ||
            item.gstin?.toLowerCase().includes(lowerSearch) ||
            item.branchCode?.toLowerCase().includes(lowerSearch) ||
            item.dataType?.toLowerCase().includes(lowerSearch),
        )
        .map((item) => ({
          ...item,
          children: item.children && item.children.length > 0 ? filterRecursive(item.children) : undefined,
        }));
    };

    return filterRecursive(allData);
  }, [allData, searchText]);

  const handleEdit = (record: TableRowData) => {
    setEditingRecord(record);
    form.setFieldsValue({
      nodeId: record.nodeId,
      nodeType: record.nodeType,
      name: record.name,
      mappings: JSON.stringify(record.mappings || {}, null, 2),
    });
    setDrawerVisible(true);
  };

  const handleSaveMapping = async (values: any) => {
    if (!editingRecord) return;

    try {
      setSubmitting(true);
      const mappingsObj = JSON.parse(values.mappings);

      const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
      const orgId = sessionStorage.getItem('orgId') ?? '';

      const payload = {
        nodeId: editingRecord.nodeId,
        nodeType: editingRecord.nodeType,
        dataType: editingRecord.dataType,
        mappings: mappingsObj,
      };

      await AxiosInstance.put(`${API_BASE_URL}/mapping`, payload, {
        headers: {
          'x-cleartax-user': sessionStorage.getItem('userId') ?? '',
          'x-cleartax-country': 'in',
          'x-cleartax-orgunit': orgId,
          'x-cleartax-product': 'GL_STREAM',
          'x-cleartax-source': 'APPCLEAR',
          'x-organisation-id': orgId,
          'x-workspace-id': workspaceId,
          'x-recon-mode': 'GL_STREAM',
        },
      });
      message.success('Business mapping updated successfully');
      setDrawerVisible(false);
      setEditingRecord(null);
      form.resetFields();
      await fetchBusinessHierarchy();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save mapping';
      message.error(`Error: ${errorMessage}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (record: TableRowData) => {
    Modal.confirm({
      title: 'Delete Business Mapping',
      content: `Are you sure you want to delete mapping for "${record.name}"?`,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk() {
        message.info('Delete functionality to be implemented');
      },
    });
  };

  const formatMappingDisplay = (mappings: Record<string, any> | undefined) => {
    if (!mappings || Object.keys(mappings).length === 0) {
      return '-';
    }

    const entries = Object.entries(mappings);
    return (
      <div className={Styles['mapping-cell']}>
        {entries.map(([key, value], index) => (
          <div key={index} className={Styles['mapping-row']}>
            <span className={Styles['key']}>{key}</span>
            <span className={Styles['value']}>
              {typeof value === 'object'
                ? JSON.stringify(value).substring(0, 50) + '...'
                : String(value)
              }
            </span>
          </div>
        ))}
      </div>
    );
  };

  const columns: ColumnsType<TableRowData> = [
    {
      title: 'NAME',
      dataIndex: 'name',
      key: 'name',
      width: '25%',
      render: (text) => <span className={Styles['name-cell']}>{text}</span>,
    },
    {
      title: 'PAN > GSTIN',
      key: 'panGstin',
      width: '25%',
      render: (_, record) => (
        <div className={Styles['pan-gstin-cell']}>
          {record.pan && (
            <div className={Styles['item']}>
              <span className={Styles['label']}>PAN:</span>
              <span className={Styles['value']}>{record.pan}</span>
            </div>
          )}
          {record.gstin && (
            <div className={Styles['item']}>
              <span className={Styles['label']}>GSTIN:</span>
              <span className={Styles['value']}>{record.gstin}</span>
            </div>
          )}
          {!record.pan && !record.gstin && <span>-</span>}
        </div>
      ),
    },
    {
      title: 'TYPE',
      dataIndex: 'dataType',
      key: 'dataType',
      width: '15%',
      render: (text) => (
        <span className={Styles['type-badge']}>
          {text || '-'}
        </span>
      ),
    },
    {
      title: 'MAPPING',
      key: 'mapping',
      width: '25%',
      render: (_, record) => formatMappingDisplay(record.mappings),
    },
    {
      title: 'ACTION',
      key: 'action',
      width: '10%',
      align: 'center',
      render: (_, record) => (
        <Space size={8}>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            className={Styles['edit-btn']}
          >
            Edit
          </Button>
        </Space>
      ),
    },
  ];

  if (error) {
    return (
      <div className={Styles['error-container']}>
        <div className={Styles['error-message']}>
          <h2>⚠️ Error Loading Data</h2>
          <p>{error}</p>
          <Button type="primary" onClick={fetchBusinessHierarchy}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={Styles['business-mapping-container']}>
      {/* Header */}
      <div className={Styles['header-section']}>
        <h1 className={Styles['page-title']}>Business Mapping</h1>
        <p className={Styles['page-description']}>
          Map your PAN and GSTIN entities to ERP dimensions like Company Code, Profit Center, and Business Area.
        </p>

        {/* Search Bar */}
        <div className={Styles['search-section']}>
          <Input
            placeholder="Search here"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className={Styles['search-input']}
            allowClear
          />
        </div>
      </div>

      {/* Table Section */}
      <Spin spinning={loading} size="large" tip="Loading business hierarchy...">
        <div className={Styles['table-wrapper']}>
          {filteredData.length === 0 ? (
            <Empty
              description={searchText ? 'No matching businesses found' : 'No businesses available'}
              style={{ marginTop: '50px' }}
            />
          ) : (
            <Table
              columns={columns}
              dataSource={filteredData}
              rowKey="key"
              pagination={{
                pageSize: 20,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total) => `Total ${total} businesses`,
              }}
              scroll={{ x: 1400 }}
              className={Styles['data-table']}
              bordered={false}
              expandable={{
                defaultExpandedRowKeys: [],
              }}
            />
          )}
        </div>
      </Spin>

      {/* Edit Drawer */}
      <Drawer
        title={`Edit Mapping - ${editingRecord?.name}`}
        placement="right"
        width={600}
        onClose={() => {
          setDrawerVisible(false);
          setEditingRecord(null);
          form.resetFields();
        }}
        open={drawerVisible}
        className={Styles['edit-drawer']}
        footer={
          <Space style={{ float: 'right' }}>
            <Button onClick={() => setDrawerVisible(false)}>Cancel</Button>
            <Button type="primary" loading={submitting} onClick={() => form.submit()}>
              Save Changes
            </Button>
          </Space>
        }
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveMapping}
          autoComplete="off"
        >
          <Form.Item label="Node ID" name="nodeId">
            <Input disabled />
          </Form.Item>

          <Form.Item label="Node Type" name="nodeType">
            <Input disabled />
          </Form.Item>

          <Form.Item label="Business Name" name="name">
            <Input disabled />
          </Form.Item>

          <Form.Item
            label="Mappings (JSON)"
            name="mappings"
            rules={[
              {
                required: true,
                message: 'Please enter mappings',
              },
              {
                validator: (_, value) => {
                  if (!value) return Promise.resolve();
                  try {
                    JSON.parse(value);
                    return Promise.resolve();
                  } catch {
                    return Promise.reject(new Error('Invalid JSON format'));
                  }
                },
              },
            ]}
          >
            <Input.TextArea
              rows={14}
              placeholder="Enter mapping configuration as JSON"
              className={Styles['json-editor']}
            />
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
};

export default BusinessMapping;

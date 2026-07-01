// 树形字典项弹窗组件（费用科目/项目结构）

import { Form, Descriptions, Input, InputNumber, Select, Modal, Button, Space, Tag, TreeSelect } from 'antd';
import { useEffect, useMemo } from 'react';
import { useDictionaryStore } from '@/stores/dictionaryStore';
import { defaultModalWidth, descriptionsStyle } from '@/styles/listPage';
import { DICTIONARY_STATUS_COLOR } from '../shared/constants';
import type { TreeModalMode } from '../shared/types';
import type { DictionaryItem } from '@/types';

interface TreeDictionaryModalProps {
  open: boolean;
  mode: TreeModalMode;
  item?: DictionaryItem;
  parentId?: string;
  confirmLoading: boolean;
  onOk: (values: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
}

export default function TreeDictionaryModal({
  open,
  mode,
  item,
  parentId,
  confirmLoading,
  onOk,
  onCancel,
}: TreeDictionaryModalProps) {
  const [form] = Form.useForm();
  const { selectedCategoryId, items } = useDictionaryStore();

  // 查看模式标识
  const isView = mode === 'view';

  // 弹窗标题
  const title = isView ? '字典项详情' : mode === 'create' ? '新建字典项' : mode === 'addChild' ? '添加子节点' : '编辑字典项';

  // 构建树形选择器数据（用于选择父级节点）
  const treeData = useMemo(() => {
    // 构建树形结构
    const buildTree = (parentId?: string): unknown[] => {
      const children = items
        .filter(i => i.parentId === parentId)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map(i => ({
          value: i.id,
          title: i.name,
          children: buildTree(i.id),
        }));
      return children.length > 0 ? children : undefined;
    };

    // 根节点列表
    const rootItems = items
      .filter(i => !i.parentId)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(i => ({
        value: i.id,
        title: i.name,
        children: buildTree(i.id),
      }));

    return rootItems;
  }, [items]);

  // 表单初始值
  const initialValues = item ? {
    ...item,
    status: item.status || 'enabled',
  } : {
    categoryId: selectedCategoryId,
    name: '',
    value: '',
    parentId: parentId || undefined,
    status: 'enabled',
    sortOrder: 1,
    remark: '',
  };

  // 弹窗打开时重置表单
  useEffect(() => {
    if (open) {
      form.resetFields();
    }
  }, [open, form]);

  // 确定按钮点击事件
  const handleOk = async () => {
    if (isView) {
      onCancel();
      return;
    }

    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        categoryId: selectedCategoryId,
        isSystem: false,
      };
      await onOk(submitData);
    } catch {
      // Ant Design 自动显示错误
    }
  };

  // Footer 按钮
  const footer = isView
    ? <Button onClick={onCancel}>关闭</Button>
    : (
      <Space>
        <Button onClick={onCancel}>取消</Button>
        <Button type="primary" loading={confirmLoading} onClick={handleOk}>
          确定
        </Button>
      </Space>
    );

  return (
    <Modal
      open={open}
      title={title}
      width={defaultModalWidth}
      destroyOnHidden
      onCancel={onCancel}
      footer={footer}
    >
      <Form
        form={form}
        component={false}
        initialValues={initialValues}
      >
        <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
          <Descriptions.Item label="父级字典项">
            {isView ? (
              (() => {
                if (!item?.parentId) return '无（根节点）';
                const parentItem = items.find(i => i.id === item.parentId);
                return parentItem?.name || '-';
              })()
            ) : (
              <Form.Item name="parentId" noStyle>
                <TreeSelect
                  treeData={treeData}
                  placeholder="请选择父级字典项（不选则为根节点）"
                  allowClear
                  showSearch
                  treeDefaultExpandAll
                  style={{ width: '100%' }}
                />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="字典项名称">
            {isView ? (
              item?.name || '-'
            ) : (
              <Form.Item
                name="name"
                rules={[{ required: true, message: '请输入字典项名称' }]}
                noStyle
              >
                <Input placeholder="请输入字典项名称" />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="字典项值">
            {isView ? (
              item?.value || '-'
            ) : (
              <Form.Item
                name="value"
                rules={[{ required: true, message: '请输入字典项值' }]}
                noStyle
              >
                <Input placeholder="请输入字典项值" />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="状态">
            {isView ? (
              <Tag color={DICTIONARY_STATUS_COLOR[item?.status || 'enabled']}>
                {item?.status === 'enabled' ? '启用' : '停用'}
              </Tag>
            ) : (
              <Form.Item name="status" noStyle>
                <Select style={{ width: '100%' }}>
                  <Select.Option value="enabled">启用</Select.Option>
                  <Select.Option value="disabled">停用</Select.Option>
                </Select>
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="排序号">
            {isView ? (
              item?.sortOrder || '-'
            ) : (
              <Form.Item
                name="sortOrder"
                rules={[{ required: true, message: '请输入排序号' }]}
                noStyle
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="系统内置">
            {isView ? (
              <Tag color={item?.isSystem ? 'orange' : 'default'}>
                {item?.isSystem ? '是' : '否'}
              </Tag>
            ) : (
              <Tag color="default">否</Tag>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="备注" span={2}>
            {isView ? (
              item?.remark || '暂无'
            ) : (
              <Form.Item name="remark" noStyle>
                <Input.TextArea rows={2} placeholder="请输入备注" />
              </Form.Item>
            )}
          </Descriptions.Item>
        </Descriptions>
      </Form>
    </Modal>
  );
}
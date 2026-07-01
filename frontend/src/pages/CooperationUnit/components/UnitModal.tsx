// 合作单位新建/编辑弹窗

import { Form, Descriptions, Input, Select, Modal, Button, Space, Divider, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { useCooperationStore } from '@/stores/cooperationStore';
import { defaultModalWidth, descriptionsStyle } from '@/styles/listPage';
import { UNIT_TYPE_OPTIONS, UNIT_STATUS_OPTIONS, INDUSTRY_OPTIONS, UNIT_TYPE_COLOR, UNIT_STATUS_COLOR } from '../shared/constants';
import BillingInfoTable from './BillingInfoTable';
import AccountTable from './AccountTable';
import type { ModalMode } from '../shared/types';
import type { CooperationUnit, BillingInfo, BankAccount } from '@/types';

interface UnitModalProps {
  open: boolean;
  mode: ModalMode;
  item?: CooperationUnit;
  confirmLoading: boolean;
  onOk: (values: CooperationUnit) => Promise<void>;
  onCancel: () => void;
}

export default function UnitModal({
  open,
  mode,
  item,
  confirmLoading,
  onOk,
  onCancel,
}: UnitModalProps) {
  const [form] = Form.useForm();
  const { checkUnitNameUnique } = useCooperationStore();
  
  // 开票信息和收付款账号状态
  const [billingInfos, setBillingInfos] = useState<BillingInfo[]>([]);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);

  // 查看模式标识
  const isView = mode === 'view';

  // 弹窗标题
  const title = isView ? '单位详情' : mode === 'create' ? '新建单位' : '编辑单位';

  // 表单初始值
  const initialValues = item ? {
    unitName: item.unitName,
    creditCode: item.creditCode,
    unitType: item.unitType,
    status: item.status,
    industry: item.industry,
    contactPerson: item.contactPerson,
    contactPhone: item.contactPhone,
    address: item.address,
    remark: item.remark,
  } : {
    unitName: '',
    creditCode: '',
    unitType: '供应商',
    status: 'enabled',
    industry: '',
    contactPerson: '',
    contactPhone: '',
    address: '',
    remark: '',
  };

  // 弹窗打开时初始化数据
  useEffect(() => {
    if (open) {
      form.resetFields();
      // 使用 setTimeout 避免 setState 同步调用警告
      setTimeout(() => {
        if (item) {
          setBillingInfos(item.billingInfos || []);
          setBankAccounts(item.bankAccounts || []);
        } else {
          setBillingInfos([]);
          setBankAccounts([]);
        }
      }, 0);
    }
  }, [open, item, form]);

  // 单位名称唯一性校验
  const validateUnitName = async (value: string) => {
    if (!value || value.trim() === '') {
      return Promise.resolve();
    }
    
    const isUnique = await checkUnitNameUnique(value, item?.id);
    if (!isUnique) {
      return Promise.reject(new Error('单位名称已存在'));
    }
    return Promise.resolve();
  };

  // 确定按钮点击事件
  const handleOk = async () => {
    if (isView) {
      onCancel();
      return;
    }

    try {
      const values = await form.validateFields();
      
      // 构建提交数据
      const submitData: CooperationUnit = {
        id: item?.id || '',
        unitNo: item?.unitNo || '',
        unitName: values.unitName,
        creditCode: values.creditCode,
        unitType: values.unitType,
        status: values.status,
        industry: values.industry,
        contactPerson: values.contactPerson,
        contactPhone: values.contactPhone,
        address: values.address,
        remark: values.remark,
        billingInfos: billingInfos.filter(info => info.companyName && info.taxNo),
        bankAccounts: bankAccounts.filter(account => account.accountName && account.bankAccount),
        createdBy: item?.createdBy || 'admin',
        createdAt: item?.createdAt || '',
        updatedAt: item?.updatedAt || '',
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
        {/* 基本信息 */}
        <Divider titlePlacement="left" plain>基本信息</Divider>
        <Descriptions column={2} bordered size="small" style={descriptionsStyle}>
          <Descriptions.Item label="单位名称">
            {isView ? (
              item?.unitName || '-'
            ) : (
              <Form.Item
                name="unitName"
                rules={[
                  { required: true, message: '请输入单位名称' },
                  { validator: (_, value) => validateUnitName(value) },
                ]}
                validateTrigger="onBlur"
                noStyle
              >
                <Input placeholder="请输入单位名称" />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="统一社会信用代码">
            {isView ? (
              item?.creditCode || '-'
            ) : (
              <Form.Item name="creditCode" noStyle>
                <Input placeholder="请输入统一社会信用代码" />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="单位类型">
            {isView ? (
              <Tag color={UNIT_TYPE_COLOR[item?.unitType || '其他']}>
                {item?.unitType || '-'}
              </Tag>
            ) : (
              <Form.Item
                name="unitType"
                rules={[{ required: true, message: '请选择单位类型' }]}
                noStyle
              >
                <Select options={UNIT_TYPE_OPTIONS} style={{ width: '100%' }} />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="状态">
            {isView ? (
              <Tag color={UNIT_STATUS_COLOR[item?.status || 'enabled']}>
                {item?.status === 'enabled' ? '启用' : '禁用'}
              </Tag>
            ) : (
              <Form.Item name="status" noStyle>
                <Select options={UNIT_STATUS_OPTIONS} style={{ width: '100%' }} />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="所属行业">
            {isView ? (
              item?.industry || '-'
            ) : (
              <Form.Item name="industry" noStyle>
                <Select options={INDUSTRY_OPTIONS} allowClear style={{ width: '100%' }} />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="联系人">
            {isView ? (
              item?.contactPerson || '-'
            ) : (
              <Form.Item name="contactPerson" noStyle>
                <Input placeholder="请输入联系人" />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="联系电话">
            {isView ? (
              item?.contactPhone || '-'
            ) : (
              <Form.Item name="contactPhone" noStyle>
                <Input placeholder="请输入联系电话" />
              </Form.Item>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="地址">
            {isView ? (
              item?.address || '-'
            ) : (
              <Form.Item name="address" noStyle>
                <Input placeholder="请输入地址" />
              </Form.Item>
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

        {/* 开票信息 */}
        <Divider titlePlacement="left" plain>开票信息</Divider>
        <BillingInfoTable
          value={billingInfos}
          onChange={setBillingInfos}
          disabled={isView}
        />

        {/* 收付款账号 */}
        <Divider titlePlacement="left" plain>收付款账号</Divider>
        <AccountTable
          value={bankAccounts}
          onChange={setBankAccounts}
          disabled={isView}
        />
      </Form>
    </Modal>
  );
}
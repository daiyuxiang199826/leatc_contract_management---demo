import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, Form, Input, Select, DatePicker, InputNumber, Button, Space, App, Row, Col, Upload } from 'antd';
import { PlusOutlined, MinusCircleOutlined, UploadOutlined, FileTextOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useContractStore } from '../../stores/contractStore';
import { useAuthStore } from '../../stores/authStore';
import type { ContractParty, ContractAmount, ContractDeposit, PriceType, PaymentType, ContractPartyRole, Contract } from '../../types';
import styles from './Edit.styles.module.css';

const { TextArea } = Input;

const contractTypeOptions = [
  { value: '采购合同', label: '采购合同' },
  { value: '销售合同', label: '销售合同' },
  { value: '服务合同', label: '服务合同' },
  { value: '租赁合同', label: '租赁合同' },
  { value: '工程合同', label: '工程合同' },
];

const partyRoleOptions = [
  { value: 'partyA', label: '甲方' },
  { value: 'partyB', label: '乙方' },
  { value: 'partyC', label: '丙方' },
  { value: 'other', label: '其他' },
];

const depositPaymentMethodOptions = [
  { value: 'cash', label: '现金' },
  { value: 'guarantee', label: '保函' },
  { value: 'cash_and_guarantee', label: '现金+保函' },
];

export default function ContractDraftEdit() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { message } = App.useApp();
  const { currentContract, addContract, editContract, fetchContractById, submitContract } = useContractStore();
  const { user } = useAuthStore();
  const [form] = Form.useForm();
  const [priceType, setPriceType] = useState<PriceType>('total');
  const [paymentType, setPaymentType] = useState<PaymentType>('payment');
  const [isSupplementary, setIsSupplementary] = useState(false);
  const [depositRequired, setDepositRequired] = useState(false);
  const [contentMode, setContentMode] = useState<'online' | 'file'>('online');
  const [contentText, setContentText] = useState('');
  const [contentFileName, setContentFileName] = useState('');
  const [saving, setSaving] = useState(false);

  const id = searchParams.get('id');
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit && id) {
      fetchContractById(id).then(contract => {
        if (contract) {
          form.setFieldsValue({
            ...contract,
            signDate: contract.signDate ? dayjs(contract.signDate) : null,
            effectDate: contract.effectDate ? dayjs(contract.effectDate) : null,
            startDate: contract.startDate ? dayjs(contract.startDate) : null,
            endDate: contract.endDate ? dayjs(contract.endDate) : null,
            depositDeadline: contract.deposit.deadline ? dayjs(contract.deposit.deadline) : null,
            signAmount: contract.amount.signAmount,
            taxRate: contract.amount.taxRate,
            unitPrice: contract.amount.unitPrice,
            measureUnit: contract.amount.measureUnit,
            estimatedQuantity: contract.amount.estimatedQuantity,
            maxLimit: contract.amount.maxLimit,
            feeRate: contract.amount.feeRate,
            feeBaseDescription: contract.amount.feeBaseDescription,
            estimatedBaseAmount: contract.amount.estimatedBaseAmount,
            depositAmount: contract.deposit.amount,
            depositPaymentMethod: contract.deposit.paymentMethod,
          });
          setPriceType(contract.priceType);
          setPaymentType(contract.paymentType);
          setIsSupplementary(contract.isSupplementary);
          setDepositRequired(contract.deposit.required);
          setContentMode(contract.contentMode || 'online');
          setContentText(contract.contentText || '');
          setContentFileName(contract.contentFileName || '');
        }
      });
    } else {
      form.setFieldsValue({ handler: user?.username || '', department: user?.department || '' });
    }
  }, [id, isEdit, fetchContractById, form, user]);

  const handleSaveDraft = async () => {
    try {
      setSaving(true);
      const values = await form.validateFields();
      const contractData = buildContractData(values);
      contractData.status = isEdit ? currentContract?.status : 'draft';
      let result;
      if (isEdit && id) {
        result = await editContract(id, contractData);
      } else {
        result = await addContract(contractData);
      }
      if (result) {
        message.success('保存成功');
        if (!isEdit) navigate(`/contract/draft/edit?id=${result.id}`);
      }
    } catch (error) {
      console.error('Validation failed:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);
      const values = await form.validateFields();
      const contractData = buildContractData(values);
      if (isEdit && id) {
        await editContract(id, contractData);
        const result = await submitContract(id);
        if (result) { message.success('提交成功'); navigate('/contract/draft'); }
      } else {
        const result = await addContract({ ...contractData, status: 'pending' });
        if (result) { message.success('提交成功'); navigate('/contract/draft'); }
      }
    } catch (error) {
      console.error('Validation failed:', error);
    } finally {
      setSaving(false);
    }
  };

  const buildContractData = (values: Record<string, unknown>): Partial<Contract> => {
    const parties: ContractParty[] = (values.parties as Array<Record<string, unknown>>)?.map((p, i) => ({
      id: String(i),
      role: p.role as ContractPartyRole,
      unitId: String(i + 1),
      unitName: p.unitName as string,
      contactPerson: p.contactPerson as string,
      contactPhone: p.contactPhone as string,
      representative: p.representative as string,
      signLocation: p.signLocation as string,
    })) || [];

    const amount: ContractAmount = { priceType };
    if (priceType === 'total') {
      amount.signAmount = values.signAmount as number;
      amount.isTaxIncluded = values.isTaxIncluded as boolean;
      amount.taxRate = values.taxRate as number;
      if (amount.signAmount && amount.taxRate) {
        amount.taxAmount = Number((amount.signAmount * amount.taxRate / (100 + amount.taxRate)).toFixed(2));
        amount.excludeTaxAmount = Number((amount.signAmount / (1 + amount.taxRate / 100)).toFixed(2));
      }
    } else if (priceType === 'unit') {
      amount.unitPrice = values.unitPrice as number;
      amount.measureUnit = values.measureUnit as string;
      amount.estimatedQuantity = values.estimatedQuantity as number;
      amount.maxLimit = values.maxLimit as number;
      if (amount.unitPrice && amount.estimatedQuantity) {
        amount.estimatedTotalAmount = amount.unitPrice * amount.estimatedQuantity;
      }
    } else if (priceType === 'rate') {
      amount.feeRate = values.feeRate as number;
      amount.feeBaseDescription = values.feeBaseDescription as string;
      amount.estimatedBaseAmount = values.estimatedBaseAmount as number;
      if (amount.feeRate && amount.estimatedBaseAmount) {
        amount.estimatedFeeAmount = amount.feeRate / 100 * amount.estimatedBaseAmount;
      }
    }

    const deposit: ContractDeposit = {
      required: depositRequired,
      amount: depositRequired ? (values.depositAmount as number) : undefined,
      paymentMethod: depositRequired ? (values.depositPaymentMethod as 'cash' | 'guarantee' | 'cash_and_guarantee') : undefined,
      deadline: depositRequired && values.depositDeadline ? dayjs(values.depositDeadline as dayjs.Dayjs).format('YYYY-MM-DD') : undefined,
      remark: values.depositRemark as string,
    };

    return {
      contractName: values.contractName as string,
      contractType: values.contractType as string,
      paymentType,
      priceType,
      isFramework: values.isFramework as boolean,
      isSupplementary,
      handler: values.handler as string,
      department: values.department as string,
      signDate: values.signDate ? dayjs(values.signDate as dayjs.Dayjs).format('YYYY-MM-DD') : '',
      effectDate: values.effectDate ? dayjs(values.effectDate as dayjs.Dayjs).format('YYYY-MM-DD') : '',
      startDate: values.startDate ? dayjs(values.startDate as dayjs.Dayjs).format('YYYY-MM-DD') : '',
      endDate: values.endDate ? dayjs(values.endDate as dayjs.Dayjs).format('YYYY-MM-DD') : '',
      parties,
      amount,
      deposit,
      contentMode,
      contentText,
      contentFileName,
      contentWordCount: contentText.length,
      remark: values.remark as string,
    };
  };

  const handleEditContent = () => {
    if (isEdit && id) navigate(`/contract/draft/content/${id}`);
    else message.warning('请先保存草稿后再编辑正文');
  };

  return (
    <div className={styles.pageContainer}>
      <Form form={form} layout="vertical" scrollToFirstError>
        <Card title="基本信息" style={{ marginBottom: 16 }}>
          <Row gutter={24}>
            <Col span={8}><Form.Item name="contractName" label="合同名称" rules={[{ required: true, message: '请输入合同名称' }]}><Input placeholder="请输入合同名称" maxLength={200} /></Form.Item></Col>
            <Col span={8}><Form.Item name="contractType" label="合同类型" rules={[{ required: true, message: '请选择合同类型' }]}><Select placeholder="请选择" options={contractTypeOptions} /></Form.Item></Col>
            <Col span={8}><Form.Item label="收付款类型" rules={[{ required: true }]}><Select value={paymentType} onChange={setPaymentType} options={[{ value: 'receipt', label: '收款合同' }, { value: 'payment', label: '付款合同' }]} /></Form.Item></Col>
            <Col span={8}><Form.Item label="价格类型" rules={[{ required: true }]}><Select value={priceType} onChange={setPriceType} options={[{ value: 'total', label: '总价合同' }, { value: 'unit', label: '单价合同' }, { value: 'rate', label: '费率合同' }]} /></Form.Item></Col>
            <Col span={8}><Form.Item name="isFramework" label="是否框架合同" initialValue={false}><Select options={[{ value: false, label: '否' }, { value: true, label: '是' }]} /></Form.Item></Col>
            <Col span={8}><Form.Item label="是否补充合同" initialValue={false}><Select value={isSupplementary ? 'yes' : 'no'} onChange={v => setIsSupplementary(v === 'yes')} options={[{ value: 'no', label: '否' }, { value: 'yes', label: '是' }]} /></Form.Item></Col>
            {isSupplementary && <Col span={8}><Form.Item name="mainContractId" label="主合同" rules={[{ required: true, message: '请选择主合同' }]}><Input placeholder="选择主合同" /></Form.Item></Col>}
            <Col span={8}><Form.Item name="handler" label="经办人"><Input readOnly /></Form.Item></Col>
            <Col span={8}><Form.Item name="department" label="所属部门"><Input readOnly /></Form.Item></Col>
          </Row>
        </Card>

        <Card title="合同日期" style={{ marginBottom: 16 }}>
          <Row gutter={24}>
            <Col span={6}><Form.Item name="signDate" label="合同签订日期" rules={[{ required: true, message: '请选择签订日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={6}><Form.Item name="effectDate" label="合同生效日期" rules={[{ required: true, message: '请选择生效日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={6}><Form.Item name="startDate" label="合同开始日期" rules={[{ required: true, message: '请选择开始日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={6}><Form.Item name="endDate" label="合同结束日期" rules={[{ required: true, message: '请选择结束日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
          </Row>
        </Card>

        <Card title="签约方信息" style={{ marginBottom: 16 }}>
          <Form.List name="parties" initialValue={[{ role: 'partyA' }, { role: 'partyB' }]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card key={key} size="small" style={{ marginBottom: 16 }} title={`签约方 ${name + 1}`}>
                    <Row gutter={24}>
                      <Col span={8}><Form.Item {...restField} name={[name, 'role']} label="签约方角色" rules={[{ required: true }]}><Select options={partyRoleOptions} /></Form.Item></Col>
                      <Col span={8}><Form.Item {...restField} name={[name, 'unitName']} label="签约单位" rules={[{ required: true, message: '请输入签约单位' }]}><Input placeholder="签约单位名称" /></Form.Item></Col>
                      <Col span={8}><Form.Item {...restField} name={[name, 'contactPerson']} label="联系人"><Input placeholder="联系人姓名" /></Form.Item></Col>
                      <Col span={8}><Form.Item {...restField} name={[name, 'contactPhone']} label="联系电话"><Input placeholder="联系电话" /></Form.Item></Col>
                      <Col span={8}><Form.Item {...restField} name={[name, 'representative']} label="签约代表人"><Input placeholder="签约代表人" /></Form.Item></Col>
                      <Col span={8}>{name > 1 && <Button type="text" danger icon={<MinusCircleOutlined />} onClick={() => remove(name)}>删除</Button>}</Col>
                    </Row>
                  </Card>
                ))}
                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>添加签约方</Button>
              </>
            )}
          </Form.List>
        </Card>

        <Card title="合同金额" style={{ marginBottom: 16 }}>
          {priceType === 'total' && (
            <Row gutter={24}>
              <Col span={8}><Form.Item name="signAmount" label="合同签订金额（元）" rules={[{ required: true, message: '请输入合同金额' }]}><InputNumber style={{ width: '100%' }} min={0} precision={2} formatter={v => `¥ ${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} /></Form.Item></Col>
              <Col span={8}><Form.Item name="isTaxIncluded" label="含税/不含税" initialValue={true}><Select options={[{ value: true, label: '含税' }, { value: false, label: '不含税' }]} /></Form.Item></Col>
              <Col span={8}><Form.Item name="taxRate" label="税率（%）"><InputNumber style={{ width: '100%' }} min={0} max={100} precision={2} /></Form.Item></Col>
            </Row>
          )}
          {priceType === 'unit' && (
            <Row gutter={24}>
              <Col span={6}><Form.Item name="unitPrice" label="单价（元）" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} min={0} precision={2} /></Form.Item></Col>
              <Col span={6}><Form.Item name="measureUnit" label="计量单位" rules={[{ required: true }]}><Input placeholder="如：元/平米" /></Form.Item></Col>
              <Col span={6}><Form.Item name="estimatedQuantity" label="预估数量"><InputNumber style={{ width: '100%' }} min={0} precision={2} /></Form.Item></Col>
              <Col span={6}><Form.Item name="maxLimit" label="最高限额（元）"><InputNumber style={{ width: '100%' }} min={0} precision={2} /></Form.Item></Col>
            </Row>
          )}
          {priceType === 'rate' && (
            <Row gutter={24}>
              <Col span={8}><Form.Item name="feeRate" label="费率（%）" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} min={0} max={100} precision={2} /></Form.Item></Col>
              <Col span={8}><Form.Item name="feeBaseDescription" label="费率计算基数说明" rules={[{ required: true }]}><TextArea rows={2} /></Form.Item></Col>
              <Col span={8}><Form.Item name="estimatedBaseAmount" label="预估基数金额（元）"><InputNumber style={{ width: '100%' }} min={0} precision={2} /></Form.Item></Col>
            </Row>
          )}
        </Card>

        <Card title="履约保证金" style={{ marginBottom: 16 }}>
          <Row gutter={24}>
            <Col span={6}><Form.Item label="是否需要履约保证金"><Select value={depositRequired ? 'yes' : 'no'} onChange={v => setDepositRequired(v === 'yes')} options={[{ value: 'no', label: '否' }, { value: 'yes', label: '是' }]} /></Form.Item></Col>
            {depositRequired && (
              <>
                <Col span={6}><Form.Item name="depositAmount" label="履约保证金金额（元）" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} min={0} precision={2} /></Form.Item></Col>
                <Col span={6}><Form.Item name="depositPaymentMethod" label="缴纳方式" rules={[{ required: true }]}><Select options={depositPaymentMethodOptions} /></Form.Item></Col>
                <Col span={6}><Form.Item name="depositDeadline" label="缴纳截止日期"><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
              </>
            )}
          </Row>
        </Card>

        <Card title="合同正文" style={{ marginBottom: 16 }}>
          <div>
            <Space>
              <Button type="primary" icon={<FileTextOutlined />} onClick={handleEditContent}>编辑正文</Button>
              <Upload
                accept=".doc,.docx,.pdf,.txt"
                beforeUpload={(file) => {
                  // 检查文件大小（限制10MB）
                  if (file.size > 10 * 1024 * 1024) {
                    message.error('文件大小不能超过10MB');
                    return false;
                  }
                  // 读取文件内容
                  const reader = new FileReader();
                  reader.onload = (e) => {
                    setContentFileName(file.name);
                    setContentText(e.target?.result as string);
                    setContentMode('file');
                    message.success(`文件"${file.name}"上传成功`);
                  };
                  reader.onerror = () => {
                    message.error('文件读取失败');
                  };
                  reader.readAsText(file);
                  return false; // 阻止自动上传
                }}
                showUploadList={false}
              >
                <Button icon={<UploadOutlined />}>上传本地文件</Button>
              </Upload>
            </Space>
            <div style={{ marginTop: 12, padding: 16, background: '#f5f5f5', borderRadius: 4 }}>
              {contentText ? (
                <span>
                  {contentMode === 'online' 
                    ? `已在线编写（约 ${contentText.length} 字）` 
                    : `已上传文件：${contentFileName}（约 ${contentText.length} 字）`}
                </span>
              ) : (
                <span style={{ color: '#999' }}>未填写正文</span>
              )}
            </div>
          </div>
        </Card>

        <Card title="附件与备注" style={{ marginBottom: 16 }}>
          <Form.Item name="remark" label="备注"><TextArea rows={3} placeholder="请输入备注信息" /></Form.Item>
        </Card>

        <div className={styles.footerActions}>
          <Space size="large">
            <Button onClick={() => navigate('/contract/draft')}>取消</Button>
            <Button onClick={handleSaveDraft} loading={saving}>保存草稿</Button>
            <Button type="primary" onClick={handleSubmit} loading={saving}>提交审批</Button>
          </Space>
        </div>
      </Form>
    </div>
  );
}

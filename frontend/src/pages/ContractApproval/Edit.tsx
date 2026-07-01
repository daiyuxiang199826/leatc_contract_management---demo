/**
 * 合同审批 - 信息填写页
 * 功能：填写合同基本信息、签约方、金额等，提交审批
 * 规范：使用 Card + Form 布局，正文区域只读预览
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Form, Input, Select, DatePicker, InputNumber, Button, Space, App, Row, Col, Typography, Tag, Steps, Upload, Table } from 'antd';
import { PlusOutlined, MinusCircleOutlined, EditOutlined, EyeOutlined, SearchOutlined, UploadOutlined, DeleteOutlined, DownloadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useContractStore } from '../../stores/contractStore';
import { useAuthStore } from '../../stores/authStore';
import type { ContractParty, ContractAmount, ContractDeposit, PriceType, PaymentType, ContractPartyRole, Contract } from '../../types';
import { CONTRACT_TYPE_OPTIONS } from './shared/constants';
import SelectProjectModal, { type Project } from './components/SelectProjectModal';
import SelectPartyModal, { type Party } from './components/SelectPartyModal';
import '@/styles/listPage.css';

const { TextArea } = Input;
const { Text } = Typography;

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

/**
 * 生成合同编号
 * 规则：HT + 年份(4位) + 月份(2位) + 4位流水号
 * 示例：HT2026060001
 */
const generateContractNo = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const seq = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  return `HT${year}${month}${seq}`;
};

export default function ContractApprovalEdit() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message } = App.useApp();
  const { currentContract, editContract, fetchContractById, submitContract } = useContractStore();
  useAuthStore();
  const [form] = Form.useForm();
  const [priceType, setPriceType] = useState<PriceType>('total');
  const [paymentType, setPaymentType] = useState<PaymentType>('payment');
  const [isSupplementary, setIsSupplementary] = useState(false);
  const [depositRequired, setDepositRequired] = useState(false);
  const [saving, setSaving] = useState(false);
  const [contentPreviewExpanded, setContentPreviewExpanded] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [partyModalOpen, setPartyModalOpen] = useState(false);
  const [partyModalIndex, setPartyModalIndex] = useState<number>(0);
  const [attachments, setAttachments] = useState<Array<{ id: string; name: string; size: number; type: string; uploadTime: string }>>([]);

  // 初始化加载数据
  useEffect(() => {
    if (id) {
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
        }
      });
    } else {
      // 新建合同时，自动生成合同编号
      form.setFieldsValue({
        contractNo: generateContractNo(),
      });
    }
  }, [id, fetchContractById, form]);

  // 构建合同数据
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
      remark: values.remark as string,
    };
  };

  // 保存草稿
  const handleSaveDraft = async () => {
    if (!id) return;
    try {
      setSaving(true);
      const values = await form.validateFields();
      const contractData = buildContractData(values);
      contractData.status = 'draft';
      const result = await editContract(id, contractData);
      if (result) {
        message.success('保存成功');
      }
    } catch (error) {
      if (error && typeof error === 'object' && 'errorFields' in error) {
        message.warning('请填写必填字段');
      }
    } finally {
      setSaving(false);
    }
  };

  // 提交审批
  const handleSubmit = async () => {
    if (!id) return;
    try {
      setSaving(true);
      const values = await form.validateFields();
      const contractData = buildContractData(values);
      await editContract(id, contractData);
      const result = await submitContract(id);
      if (result) {
        message.success('提交成功，合同已进入审批流程');
        navigate('/contract/approval');
      }
    } catch (error: unknown) {
      // Ant Design 表单验证失败
      if (error && typeof error === 'object' && 'errorFields' in error) {
        const errorFields = (error as { errorFields: Array<{ name: string[]; errors: string[] }> }).errorFields;
        if (errorFields.length > 0) {
          const firstError = errorFields[0];
          message.error(`请填写必填字段：${firstError.name.join('.')}`);
        }
      } else {
        message.error('提交失败，请重试');
        console.error('提交审批失败:', error);
      }
    } finally {
      setSaving(false);
    }
  };

  // 编辑正文
  const handleEditContent = () => {
    if (id) {
      navigate(`/contract/draft/content/${id}?from=approval`);
    }
  };

  // 返回列表
  const handleCancel = () => {
    navigate('/contract/approval');
  };

  // 选择项目
  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    form.setFieldsValue({ projectName: project.projectName, projectId: project.id });
    setProjectModalOpen(false);
  };

  // 选择签约单位
  const handleSelectParty = (party: Party) => {
    const parties = form.getFieldValue('parties') || [];
    parties[partyModalIndex] = {
      ...parties[partyModalIndex],
      unitName: party.unitName,
      unitId: party.id,
      contactPerson: party.contactPerson,
      contactPhone: party.contactPhone,
    };
    form.setFieldsValue({ parties });
    setPartyModalOpen(false);
  };

  // 打开签约单位选择弹窗
  const openPartyModal = (index: number) => {
    setPartyModalIndex(index);
    setPartyModalOpen(true);
  };

  // 附件上传处理
  const handleUpload = (file: File) => {
    const newAttachment = {
      id: `att_${Date.now()}`,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
    };
    setAttachments(prev => [...prev, newAttachment]);
    return false; // 阻止自动上传
  };

  // 删除附件
  const handleDeleteAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  // 格式化文件大小
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };

  // 正文状态显示
  const contentText = currentContract?.contentText || '';
  const contentFileName = currentContract?.contentFileName || '';
  const contentWordCount = currentContract?.contentWordCount || 0;

  return (
    <div style={{ padding: 16, background: '#fff', minHeight: '100%' }}>
      {/* 步骤条 */}
      <Steps
        current={1}
        size="small"
        style={{ marginBottom: 24 }}
        items={[
          { title: '起草正文', status: 'finish' },
          { title: '填写信息', status: 'process' },
          { title: '提交审批', status: 'wait' },
        ]}
      />

      <Form form={form} layout="vertical" scrollToFirstError>
        {/* 基本信息 */}
        <Card title={<span className="section-title">基本信息</span>} size="small" style={{ marginBottom: 16 }}>
          <Row gutter={24}>
            <Col span={8}><Form.Item name="contractNo" label="合同编号" rules={[{ required: true, message: '请输入合同编号' }]}><Input placeholder="自动生成" readOnly /></Form.Item></Col>
            <Col span={8}><Form.Item name="contractName" label="合同名称" rules={[{ required: true, message: '请输入合同名称' }]}><Input placeholder="请输入合同名称" maxLength={200} /></Form.Item></Col>
            <Col span={8}><Form.Item name="contractType" label="合同类型" rules={[{ required: true, message: '请选择合同类型' }]}><Select placeholder="请选择" options={CONTRACT_TYPE_OPTIONS} /></Form.Item></Col>
            <Col span={8}><Form.Item label="收付款类型" rules={[{ required: true }]}><Select value={paymentType} onChange={setPaymentType} options={[{ value: 'receipt', label: '收款合同' }, { value: 'payment', label: '付款合同' }]} /></Form.Item></Col>
            <Col span={8}><Form.Item label="价格类型" rules={[{ required: true }]}><Select value={priceType} onChange={setPriceType} options={[{ value: 'total', label: '总价合同' }, { value: 'unit', label: '单价合同' }, { value: 'rate', label: '费率合同' }]} /></Form.Item></Col>
            <Col span={8}><Form.Item name="isFramework" label="是否框架合同" initialValue={false}><Select options={[{ value: false, label: '否' }, { value: true, label: '是' }]} /></Form.Item></Col>
            <Col span={8}><Form.Item label="是否补充合同" initialValue={false}><Select value={isSupplementary ? 'yes' : 'no'} onChange={v => setIsSupplementary(v === 'yes')} options={[{ value: 'no', label: '否' }, { value: 'yes', label: '是' }]} /></Form.Item></Col>
            {isSupplementary && <Col span={8}><Form.Item name="mainContractId" label="主合同" rules={[{ required: true, message: '请选择主合同' }]}><Input placeholder="选择主合同" /></Form.Item></Col>}
            <Col span={8}><Form.Item name="handler" label="经办人"><Input readOnly /></Form.Item></Col>
            <Col span={8}><Form.Item name="department" label="所属部门"><Input readOnly /></Form.Item></Col>
            <Col span={8}>
              <Form.Item name="projectName" label="所属项目">
                <Input
                  placeholder="点击选择项目"
                  readOnly
                  onClick={() => setProjectModalOpen(true)}
                  suffix={<SearchOutlined style={{ cursor: 'pointer' }} onClick={() => setProjectModalOpen(true)} />}
                />
              </Form.Item>
              <Form.Item name="projectId" hidden><Input /></Form.Item>
            </Col>
          </Row>
        </Card>

        {/* 合同日期 */}
        <Card title={<span className="section-title">合同日期</span>} size="small" style={{ marginBottom: 16 }}>
          <Row gutter={24}>
            <Col span={6}><Form.Item name="signDate" label="合同签订日期" rules={[{ required: true, message: '请选择签订日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={6}><Form.Item name="effectDate" label="合同生效日期" rules={[{ required: true, message: '请选择生效日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={6}><Form.Item name="startDate" label="合同开始日期" rules={[{ required: true, message: '请选择开始日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={6}><Form.Item name="endDate" label="合同结束日期" rules={[{ required: true, message: '请选择结束日期' }]}><DatePicker style={{ width: '100%' }} /></Form.Item></Col>
          </Row>
        </Card>

        {/* 签约方信息 */}
        <Card title={<span className="section-title">签约方信息</span>} size="small" style={{ marginBottom: 16 }}>
          <Form.List name="parties" initialValue={[{ role: 'partyA' }, { role: 'partyB' }]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card key={key} size="small" style={{ marginBottom: 16 }} title={`签约方 ${name + 1}`}>
                    <Row gutter={24}>
                      <Col span={8}><Form.Item {...restField} name={[name, 'role']} label="签约方角色" rules={[{ required: true }]}><Select options={partyRoleOptions} /></Form.Item></Col>
                      <Col span={8}>
                        <Form.Item {...restField} name={[name, 'unitName']} label="签约单位" rules={[{ required: true, message: '请选择签约单位' }]}>
                          <Input
                            placeholder="点击选择单位"
                            readOnly
                            onClick={() => openPartyModal(name)}
                            suffix={<SearchOutlined style={{ cursor: 'pointer' }} onClick={() => openPartyModal(name)} />}
                          />
                        </Form.Item>
                        <Form.Item {...restField} name={[name, 'unitId']} hidden><Input /></Form.Item>
                      </Col>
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

        {/* 合同金额 */}
        <Card title={<span className="section-title">合同金额</span>} size="small" style={{ marginBottom: 16 }}>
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

        {/* 履约保证金 */}
        <Card title={<span className="section-title">履约保证金</span>} size="small" style={{ marginBottom: 16 }}>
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

        {/* 合同正文（只读预览 + 编辑按钮） */}
        <Card
          title={<span className="section-title">合同正文</span>}
          size="small"
          style={{ marginBottom: 16 }}
          extra={
            <Space>
              <Button icon={<EyeOutlined />} onClick={() => setContentPreviewExpanded(!contentPreviewExpanded)}>
                {contentPreviewExpanded ? '收起预览' : '展开预览'}
              </Button>
              <Button type="primary" icon={<EditOutlined />} onClick={handleEditContent}>编辑正文</Button>
            </Space>
          }
        >
          <div style={{ marginBottom: 16 }}>
            <Space>
              <Tag color="blue">正文状态</Tag>
              {contentText ? (
                <Text>已在线编写（约 {contentWordCount} 字）</Text>
              ) : contentFileName ? (
                <Text>已上传：{contentFileName}</Text>
              ) : (
                <Text type="secondary">未填写正文</Text>
              )}
              {currentContract?.updatedAt && (
                <Text type="secondary">最后保存：{currentContract.updatedAt}</Text>
              )}
            </Space>
          </div>

          {/* 正文预览区 */}
          {contentPreviewExpanded && (
            <div
              style={{
                padding: 16,
                background: '#fafafa',
                borderRadius: 4,
                border: '1px solid #e8e8e8',
                maxHeight: 400,
                overflow: 'auto',
              }}
            >
              {contentText ? (
                <div dangerouslySetInnerHTML={{ __html: contentText }} />
              ) : (
                <div style={{ textAlign: 'center', color: '#999' }}>暂无正文内容</div>
              )}
            </div>
          )}
        </Card>

        {/* 附件与备注 */}
        <Card title={<span className="section-title">附件与备注</span>} size="small" style={{ marginBottom: 16 }}>
          <Form.Item label="附件上传">
            <Upload
              beforeUpload={handleUpload}
              showUploadList={false}
              multiple
            >
              <Button icon={<UploadOutlined />}>点击上传附件</Button>
            </Upload>
            {attachments.length > 0 && (
              <Table
                dataSource={attachments}
                rowKey="id"
                size="small"
                style={{ marginTop: 16 }}
                pagination={false}
                columns={[
                  { title: '文件名', dataIndex: 'name', key: 'name' },
                  { title: '文件大小', dataIndex: 'size', key: 'size', width: 120, render: (size: number) => formatFileSize(size) },
                  { title: '上传时间', dataIndex: 'uploadTime', key: 'uploadTime', width: 180 },
                  {
                    title: '操作',
                    key: 'action',
                    width: 120,
                    render: (_: unknown, record: { id: string; name: string }) => (
                      <Space>
                        <Button type="link" size="small" icon={<DownloadOutlined />}>下载</Button>
                        <Button type="link" size="small" danger icon={<DeleteOutlined />} onClick={() => handleDeleteAttachment(record.id)}>删除</Button>
                      </Space>
                    ),
                  },
                ]}
              />
            )}
          </Form.Item>
          <Form.Item name="remark" label="备注"><TextArea rows={3} placeholder="请输入备注信息" /></Form.Item>
        </Card>

        {/* 底部操作按钮 */}
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <Space size="large">
            <Button onClick={handleCancel}>取消</Button>
            <Button onClick={handleSaveDraft} loading={saving}>保存草稿</Button>
            <Button type="primary" onClick={handleSubmit} loading={saving}>提交审批</Button>
          </Space>
        </div>
      </Form>

      {/* 所属项目选择弹窗 */}
      <SelectProjectModal
        open={projectModalOpen}
        onCancel={() => setProjectModalOpen(false)}
        onOk={handleSelectProject}
      />

      {/* 签约单位选择弹窗 */}
      <SelectPartyModal
        open={partyModalOpen}
        onCancel={() => setPartyModalOpen(false)}
        onOk={handleSelectParty}
      />
    </div>
  );
}

import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Form } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { PerformanceIssue } from '@/types';
import { usePerformanceIssueStore } from '@/stores/performanceIssueStore';
import { IssueForm, IssueProcessForm } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';

export default function PerformanceIssueFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message } = App.useApp();
  const { currentIssue, listLoading, mutationLoading, fetchIssueDetail, addIssue, editIssue } = usePerformanceIssueStore();

  const [mainForm] = Form.useForm();
  const [processForm] = Form.useForm();

  const isEdit = Boolean(id);
  const pageTitle = isEdit ? '编辑问题记录' : '新建问题记录';

  useEffect(() => {
    if (isEdit && id) {
      fetchIssueDetail(id);
    }
  }, [isEdit, id, fetchIssueDetail]);

  // 当详情加载完成后，初始化表单数据
  useEffect(() => {
    if (currentIssue && isEdit) {
      mainForm.setFieldsValue({
        contractNo: currentIssue.contractNo,
        contractName: currentIssue.contractName,
        issueType: currentIssue.issueType,
        issueTitle: currentIssue.issueTitle,
        issueDate: currentIssue.issueDate ? dayjs(currentIssue.issueDate) : undefined,
        severity: currentIssue.severity,
        responsibility: currentIssue.responsibility,
        estimatedImpact: currentIssue.estimatedImpact,
        description: currentIssue.description,
      });
      processForm.setFieldsValue({
        handler: currentIssue.handler,
        deadline: currentIssue.deadline ? dayjs(currentIssue.deadline) : undefined,
        actualDate: currentIssue.actualDate ? dayjs(currentIssue.actualDate) : undefined,
        solution: currentIssue.solution,
        processResult: currentIssue.processResult,
        processRemark: currentIssue.processRemark,
      });
    }
  }, [currentIssue, isEdit, mainForm, processForm]);

  // 保存
  const handleSubmit = async () => {
    try {
      const mainValues = await mainForm.validateFields();
      const processValues = await processForm.validateFields();

      const submitData = {
        contractId: currentIssue?.contractId || 'mock-contract-id',
        contractNo: mainValues.contractNo,
        contractName: mainValues.contractName,
        issueType: mainValues.issueType,
        issueTitle: mainValues.issueTitle,
        issueDate: mainValues.issueDate ? mainValues.issueDate.format('YYYY-MM-DD') : '',
        severity: mainValues.severity,
        responsibility: mainValues.responsibility,
        estimatedImpact: mainValues.estimatedImpact,
        description: mainValues.description,
        attachments: [],
        handler: processValues.handler,
        deadline: processValues.deadline ? processValues.deadline.format('YYYY-MM-DD') : undefined,
        actualDate: processValues.actualDate ? processValues.actualDate.format('YYYY-MM-DD') : undefined,
        solution: processValues.solution,
        processResult: processValues.processResult,
        processRemark: processValues.processRemark,
        createdBy: '当前用户',
      };

      if (isEdit && id) {
        await editIssue(id, submitData);
        message.success('编辑成功');
      } else {
        await addIssue(submitData);
        message.success('创建成功');
      }
      navigate('/contract/performance/issues');
    } catch {
      // 校验失败或API错误
    }
  };

  if (listLoading && isEdit) {
    return <Spin style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }} />;
  }

  return (
    <div style={listContainerStyle}>
      {/* 页头 */}
      <div style={pageHeaderStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>返回</Button>
          <span style={{ fontSize: 18, fontWeight: 700 }}>{pageTitle}</span>
        </div>
        <Space>
          <Button onClick={() => navigate(-1)}>取消</Button>
          <Button type="primary" loading={mutationLoading} onClick={handleSubmit}>保存</Button>
        </Space>
      </div>

      {/* 内容区 */}
      <div style={pageContentStyle}>
        <IssueForm
          form={mainForm}
          initialValues={isEdit && currentIssue ? currentIssue : undefined}
          readonly={false}
        />
        <IssueProcessForm
          form={processForm}
          initialValues={isEdit && currentIssue ? currentIssue : undefined}
          readonly={false}
        />
      </div>
    </div>
  );
}
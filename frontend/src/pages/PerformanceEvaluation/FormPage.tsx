import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Space, Spin, App, Form } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { PerformanceEvaluation } from '@/types';
import { usePerformanceEvaluationStore } from '@/stores/performanceEvaluationStore';
import { EvaluationForm } from './components';
import { listContainerStyle, pageHeaderStyle, pageContentStyle } from '@/styles/listPage';
import '@/styles/listPage.css';

export default function PerformanceEvaluationFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { message } = App.useApp();
  const { currentEvaluation, listLoading, mutationLoading, fetchEvaluationDetail, addEvaluation, editEvaluation } = usePerformanceEvaluationStore();

  const [form] = Form.useForm();

  const isEdit = Boolean(id);
  const pageTitle = isEdit ? '编辑履约评价' : '新建履约评价';

  useEffect(() => {
    if (isEdit && id) {
      fetchEvaluationDetail(id);
    }
  }, [isEdit, id, fetchEvaluationDetail]);

  // 当详情加载完成后，初始化表单数据
  useEffect(() => {
    if (currentEvaluation && isEdit) {
      form.setFieldsValue({
        contractNo: currentEvaluation.contractNo,
        contractName: currentEvaluation.contractName,
        evaluatedUnit: currentEvaluation.evaluatedUnit,
        evaluationDate: currentEvaluation.evaluationDate ? dayjs(currentEvaluation.evaluationDate) : undefined,
        evaluator: currentEvaluation.evaluator,
        timelinessScore: currentEvaluation.timelinessScore,
        qualityScore: currentEvaluation.qualityScore,
        cooperationScore: currentEvaluation.cooperationScore,
        communicationScore: currentEvaluation.communicationScore,
        evaluationRemark: currentEvaluation.evaluationRemark,
        improvementSuggestion: currentEvaluation.improvementSuggestion,
        recommendCooperation: currentEvaluation.recommendCooperation,
      });
    }
  }, [currentEvaluation, isEdit, form]);

  // 保存
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const submitData = {
        contractId: currentEvaluation?.contractId || 'mock-contract-id',
        contractNo: values.contractNo,
        contractName: values.contractName,
        evaluatedUnit: values.evaluatedUnit,
        evaluationDate: values.evaluationDate ? values.evaluationDate.format('YYYY-MM-DD') : '',
        evaluator: values.evaluator,
        timelinessScore: values.timelinessScore,
        qualityScore: values.qualityScore,
        cooperationScore: values.cooperationScore,
        communicationScore: values.communicationScore,
        evaluationRemark: values.evaluationRemark,
        improvementSuggestion: values.improvementSuggestion,
        recommendCooperation: values.recommendCooperation,
        status: 'draft' as const,
      };

      if (isEdit && id) {
        await editEvaluation(id, submitData);
        message.success('编辑成功');
      } else {
        await addEvaluation(submitData);
        message.success('创建成功');
      }
      navigate('/contract/performance/evaluation');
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
        <EvaluationForm
          form={form}
          initialValues={isEdit && currentEvaluation ? currentEvaluation : undefined}
          readonly={false}
        />
      </div>
    </div>
  );
}
// 项目新建/编辑弹窗

import { Form, Descriptions, Input, Select, Modal, Button, Space, Divider, Tag, Upload } from 'antd';
import { useEffect, useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { useProjectStore } from '@/stores/projectStore';
import { defaultModalWidth, descriptionsStyle } from '@/styles/listPage';
import { PROJECT_STATUS_OPTIONS, PROJECT_STATUS_COLOR, PROJECT_STATUS_LABEL } from '../shared/constants';
import SelectUnitModal from './SelectUnitModal';
import SelectStructureModal from './SelectStructureModal';
import type { ModalMode } from '../shared/types';
import type { Project, CooperationUnit } from '@/types';

interface ProjectModalProps {
  open: boolean;
  mode: ModalMode;
  item?: Project;
  confirmLoading: boolean;
  onOk: (values: Project) => Promise<void>;
  onCancel: () => void;
}

export default function ProjectModal({
  open,
  mode,
  item,
  confirmLoading,
  onOk,
  onCancel,
}: ProjectModalProps) {
  const [form] = Form.useForm();
  const { checkProjectNameUnique } = useProjectStore();
  
  // 项目业主和项目结构状态
  const [selectedUnit, setSelectedUnit] = useState<CooperationUnit | null>(null);
  const [selectedStructureId, setSelectedStructureId] = useState<string | null>(null);
  const [selectedStructureName, setSelectedStructureName] = useState<string | null>(null);
  
  // 弹窗状态
  const [unitModalOpen, setUnitModalOpen] = useState(false);
  const [structureModalOpen, setStructureModalOpen] = useState(false);
  
  // 项目图片和附件状态
  const [images, setImages] = useState<string[]>([]);
  const [attachments, setAttachments] = useState<string[]>([]);

  // 查看模式标识
  const isView = mode === 'view';

  // 弹窗标题
  const title = isView ? '项目详情' : mode === 'create' ? '新建项目' : '编辑项目';

  // 表单初始值
  const initialValues = item ? {
    projectName: item.projectName,
    projectStatus: item.projectStatus,
    description: item.description,
    remark: item.remark,
  } : {
    projectName: '',
    projectStatus: 'normal',
    description: '',
    remark: '',
  };

  // 弹窗打开时初始化数据
  useEffect(() => {
    if (open) {
      form.resetFields();
      // 使用 setTimeout 避免 setState 同步调用警告
      setTimeout(() => {
        if (item) {
          setSelectedUnit({
            id: item.projectOwnerId,
            unitName: item.projectOwnerName,
          } as CooperationUnit);
          setSelectedStructureId(item.structureId || null);
          setSelectedStructureName(item.structureName || null);
          setImages(item.images || []);
          setAttachments(item.attachments || []);
        } else {
          setSelectedUnit(null);
          setSelectedStructureId(null);
          setSelectedStructureName(null);
          setImages([]);
          setAttachments([]);
        }
      }, 0);
    }
  }, [open, item, form]);

  // 项目名称唯一性校验
  const validateProjectName = async (value: string) => {
    if (!value || value.trim() === '') {
      return Promise.resolve();
    }
    
    const isUnique = await checkProjectNameUnique(value, item?.id);
    if (!isUnique) {
      return Promise.reject(new Error('项目名称已存在'));
    }
    return Promise.resolve();
  };

  // 选择项目业主
  const handleSelectUnit = (unit: CooperationUnit) => {
    setSelectedUnit(unit);
    setUnitModalOpen(false);
  };

  // 选择项目结构
  const handleSelectStructure = (structureId: string, structureName: string) => {
    setSelectedStructureId(structureId);
    setSelectedStructureName(structureName);
    setStructureModalOpen(false);
  };

  // 确定按钮点击事件
  const handleOk = async () => {
    if (isView) {
      onCancel();
      return;
    }

    try {
      const values = await form.validateFields();
      
      // 校验项目业主
      if (!selectedUnit) {
        throw new Error('请选择项目业主');
      }
      
      // 构建提交数据
      const submitData: Project = {
        id: item?.id || '',
        projectNo: item?.projectNo || '',
        projectName: values.projectName,
        projectStatus: values.projectStatus,
        projectOwnerId: selectedUnit.id,
        projectOwnerName: selectedUnit.unitName,
        structureId: selectedStructureId || undefined,
        structureName: selectedStructureName || undefined,
        description: values.description,
        images: images,
        attachments: attachments,
        remark: values.remark,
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
    <>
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
            <Descriptions.Item label="项目编号">
              {item?.projectNo || '自动生成'}
            </Descriptions.Item>

            <Descriptions.Item label="项目名称">
              {isView ? (
                item?.projectName || '-'
              ) : (
                <Form.Item
                  name="projectName"
                  rules={[
                    { required: true, message: '请输入项目名称' },
                    { validator: (_, value) => validateProjectName(value) },
                  ]}
                  validateTrigger="onBlur"
                  noStyle
                >
                  <Input placeholder="请输入项目名称" />
                </Form.Item>
              )}
            </Descriptions.Item>

            <Descriptions.Item label="项目状态">
              {isView ? (
                <Tag color={PROJECT_STATUS_COLOR[item?.projectStatus || 'normal']}>
                  {PROJECT_STATUS_LABEL[item?.projectStatus || 'normal']}
                </Tag>
              ) : (
                <Form.Item
                  name="projectStatus"
                  rules={[{ required: true, message: '请选择项目状态' }]}
                  noStyle
                >
                  <Select options={PROJECT_STATUS_OPTIONS} style={{ width: '100%' }} />
                </Form.Item>
              )}
            </Descriptions.Item>

            <Descriptions.Item label="项目业主">
              {isView ? (
                item?.projectOwnerName || '-'
              ) : (
                <Space>
                  <span>{selectedUnit?.unitName || '未选择'}</span>
                  <Button type="link" onClick={() => setUnitModalOpen(true)}>
                    选择
                  </Button>
                </Space>
              )}
            </Descriptions.Item>

            <Descriptions.Item label="所属项目结构" span={2}>
              {isView ? (
                item?.structureName || '无'
              ) : (
                <Space>
                  <span>{selectedStructureName || '未选择'}</span>
                  <Button type="link" onClick={() => setStructureModalOpen(true)}>
                    选择
                  </Button>
                  {selectedStructureId && (
                    <Button type="link" onClick={() => {
                      setSelectedStructureId(null);
                      setSelectedStructureName(null);
                    }}>
                      清空
                    </Button>
                  )}
                </Space>
              )}
            </Descriptions.Item>

            <Descriptions.Item label="项目描述" span={2}>
              {isView ? (
                item?.description || '暂无'
              ) : (
                <Form.Item name="description" noStyle>
                  <Input.TextArea rows={3} placeholder="请输入项目描述" />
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

          {/* 项目图片 */}
          <Divider titlePlacement="left" plain>项目图片（最多5张）</Divider>
          {isView ? (
            <div style={{ display: 'flex', gap: 8 }}>
              {images.length > 0 ? (
                images.map((img, index) => (
                  <div key={index} style={{ width: 100, height: 100, border: '1px solid #d9d9d9', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span>{img}</span>
                  </div>
                ))
              ) : (
                <span style={{ color: '#999' }}>暂无图片</span>
              )}
            </div>
          ) : (
            <Upload
              listType="picture-card"
              fileList={images.map((img, index) => ({
                uid: `${index}`,
                name: img,
                status: 'done',
                url: img,
              }))}
              beforeUpload={() => false}
              onChange={({ fileList }) => {
                if (fileList.length <= 5) {
                  setImages(fileList.map(f => f.name || f.url || ''));
                }
              }}
              maxCount={5}
            >
              {images.length < 5 && (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>上传</div>
                </div>
              )}
            </Upload>
          )}

          {/* 附件 */}
          <Divider titlePlacement="left" plain>附件</Divider>
          {isView ? (
            <div>
              {attachments.length > 0 ? (
                attachments.map((file, index) => (
                  <div key={index} style={{ marginBottom: 4 }}>
                    <span>{file}</span>
                  </div>
                ))
              ) : (
                <span style={{ color: '#999' }}>暂无附件</span>
              )}
            </div>
          ) : (
            <Upload
              fileList={attachments.map((file, index) => ({
                uid: `${index}`,
                name: file,
                status: 'done',
              }))}
              beforeUpload={() => false}
              onChange={({ fileList }) => {
                setAttachments(fileList.map(f => f.name || ''));
              }}
            >
              <Button icon={<PlusOutlined />}>上传附件</Button>
            </Upload>
          )}
        </Form>
      </Modal>

      {/* 选择单位弹窗 */}
      <SelectUnitModal
        open={unitModalOpen}
        onSelect={handleSelectUnit}
        onCancel={() => setUnitModalOpen(false)}
      />

      {/* 选择项目结构弹窗 */}
      <SelectStructureModal
        open={structureModalOpen}
        onSelect={handleSelectStructure}
        onCancel={() => setStructureModalOpen(false)}
      />
    </>
  );
}
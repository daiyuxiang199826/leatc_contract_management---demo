import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Modal, Form, Select, Descriptions, Input, Tag, Radio, Upload, Button, Tooltip, Dropdown,
} from 'antd';
import type { UploadFile, UploadProps } from 'antd';
import {
  BoldOutlined, ItalicOutlined, UnderlineOutlined, StrikethroughOutlined,
  OrderedListOutlined, UnorderedListOutlined, AlignLeftOutlined, AlignCenterOutlined, AlignRightOutlined,
  ClearOutlined, UploadOutlined, FileTextOutlined, FilePdfOutlined, CopyOutlined,
} from '@ant-design/icons';
import type { ContractTemplate } from '../../../types';
import { descriptionsStyle } from '../../../styles/listPage';
import type { ModalMode } from '../shared/constants';
import { CONTRACT_TYPE_COLOR, VARIABLES, CONTRACT_TYPE_OPTIONS, STATUS_OPTIONS } from '../shared/constants';

interface TemplateModalProps {
  open: boolean;
  mode: ModalMode;
  item: ContractTemplate | null;
  onOk: (data: Partial<ContractTemplate>) => Promise<void>;
  onCancel: () => void;
}

const toolbarBtnStyle: React.CSSProperties = {
  width: 28,
  height: 28,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid #d9d9d9',
  borderRadius: 4,
  cursor: 'pointer',
  background: '#fff',
  marginRight: 4,
};

const getFileIcon = (fileType?: string) => {
  if (fileType === 'pdf') return <FilePdfOutlined style={{ fontSize: 32, color: '#ff4d4f' }} />;
  return <FileTextOutlined style={{ fontSize: 32, color: '#1677ff' }} />;
};

export default function TemplateModal({ open, mode, item, onOk, onCancel }: TemplateModalProps) {
  const [form] = Form.useForm();
  const editorRef = useRef<HTMLDivElement>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  // 根据 item 计算初始状态
  const initialContentMode = useMemo(() => item?.contentMode || 'online', [item]);
  const initialUploadedFile = useMemo(() => {
    if (item?.contentMode === 'file' && item.contentFile) {
      return {
        name: item.contentFileName || '未知文件',
        type: item.contentFileType || 'word' as const,
        content: item.content || '',
        fileUrl: item.contentFile,
      };
    }
    return null;
  }, [item]);

  const [contentMode, setContentMode] = useState<'online' | 'file'>(initialContentMode);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; type: 'word' | 'pdf' | 'txt'; content: string; fileUrl?: string } | null>(initialUploadedFile);

  // 当 item 变化时更新状态
  useEffect(() => {
    if (open && item) {
      form.setFieldsValue(item);
      setContentMode(item.contentMode || 'online');
      if (item.contentMode === 'online' && editorRef.current) {
        editorRef.current.innerHTML = item.content || '<p>请在此输入合同正文内容...</p>';
      } else if (item.contentMode === 'file' && item.contentFile) {
        setUploadedFile({
          name: item.contentFileName || '未知文件',
          type: item.contentFileType || 'word',
          content: item.content || '',
          fileUrl: item.contentFile,
        });
      }
    }
  }, [open, item, form]);

  // 当 open 变为 true 且无 item 时重置
  useEffect(() => {
    if (open && !item) {
      form.resetFields();
      setContentMode('online');
      setUploadedFile(null);
      setFileList([]);
      if (editorRef.current) {
        editorRef.current.innerHTML = '<p>请在此输入合同正文内容...</p>';
      }
    }
  }, [open, item, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      let data: Partial<ContractTemplate>;

      if (contentMode === 'online') {
        data = { ...values, contentMode: 'online', content: editorRef.current?.innerHTML || '' };
      } else {
        data = {
          ...values,
          contentMode: 'file',
          content: uploadedFile?.content || '',
          contentFile: uploadedFile?.fileUrl || '',
          contentFileName: uploadedFile?.name || '',
          contentFileType: uploadedFile?.type,
        };
      }

      setConfirmLoading(true);
      await onOk(data);
      setConfirmLoading(false);
    } catch (err) {
      setConfirmLoading(false);
      console.error(err);
    }
  };

  const execCommand = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const insertVariable = (variable: string) => {
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      const textNode = document.createTextNode(variable);
      range.insertNode(textNode);
      range.setStartAfter(textNode);
      range.setEndAfter(textNode);
      selection.removeAllRanges();
      selection.addRange(range);
    } else if (editorRef.current) {
      editorRef.current.innerHTML += variable;
    }
  };

  const handleFileUpload = async (file: File) => {
    const fileName = file.name.toLowerCase();
    const isWord = fileName.endsWith('.docx') || fileName.endsWith('.doc');
    const isPdf = fileName.endsWith('.pdf');
    const isTxt = fileName.endsWith('.txt');

    if (!isWord && !isPdf && !isTxt) {
      return false;
    }

    try {
      const fileUrl = URL.createObjectURL(file);

      if (isWord) {
        setUploadedFile({
          name: file.name,
          type: 'word',
          content: '',
          fileUrl: fileUrl,
        });
      } else if (isPdf) {
        setUploadedFile({
          name: file.name,
          type: 'pdf',
          content: '',
          fileUrl: fileUrl,
        });
      } else if (isTxt) {
        const text = await file.text();
        const htmlContent = text.split('\n').map(line => `<p>${line || '&nbsp;'}</p>`).join('');
        setUploadedFile({
          name: file.name,
          type: 'txt',
          content: htmlContent,
          fileUrl: fileUrl,
        });
      }
    } catch (error) {
      console.error(error);
    }
    return false;
  };

  const uploadProps: UploadProps = {
    beforeUpload: handleFileUpload,
    fileList,
    onChange: ({ fileList: newFileList }) => setFileList(newFileList),
    accept: '.docx,.doc,.pdf,.txt',
    maxCount: 1,
    showUploadList: false,
  };

  const renderContentPreview = () => {
    if (!item) return null;

    if (item.contentMode === 'file') {
      if (item.contentFileType === 'pdf' && item.contentFile) {
        return (
          <iframe
            src={item.contentFile}
            style={{ width: '100%', height: 500, border: 'none' }}
            title="PDF预览"
          />
        );
      }
      if (item.contentFileType === 'word' && item.contentFile) {
        return (
          <div style={{ padding: 16, background: '#f5f5f5', borderRadius: 4, textAlign: 'center' }}>
            <FileTextOutlined style={{ fontSize: 48, color: '#1677ff', marginBottom: 16 }} />
            <p style={{ marginBottom: 8 }}>{item.contentFileName}</p>
            <Button type="primary" href={item.contentFile} target="_blank">下载查看 Word 文件</Button>
          </div>
        );
      }
    }

    return (
      <div
        style={{
          border: '1px solid #d9d9d9',
          borderRadius: 4,
          padding: 16,
          minHeight: 300,
          background: '#fafafa',
          maxHeight: 500,
          overflow: 'auto',
        }}
        dangerouslySetInnerHTML={{ __html: item.content || '<p style="color:#999">暂无正文内容</p>' }}
      />
    );
  };

  const title = mode === 'create' ? '新建合同范本' : mode === 'edit' ? '编辑合同范本' : '合同范本详情';

  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      destroyOnHidden
      width={950}
      confirmLoading={confirmLoading}
      footer={mode === 'view'
        ? <Button onClick={onCancel}>关闭</Button>
        : [
          <Button key="cancel" onClick={onCancel}>取消</Button>,
          <Button key="submit" type="primary" loading={confirmLoading} onClick={handleOk}>确定</Button>,
        ]
      }
    >
      <Form form={form} component={false}>
        <Descriptions column={3} bordered size="small" style={descriptionsStyle}>
          <Descriptions.Item label="范本名称">
            {mode === 'view' ? item?.name : (
              <Form.Item name="name" rules={[{ required: true, message: '请输入范本名称' }]} noStyle>
                <Input placeholder="请输入范本名称" />
              </Form.Item>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="合同类型">
            {mode === 'view' ? (
              <Tag color={CONTRACT_TYPE_COLOR[item?.contractType ?? '']}>{item?.contractType}</Tag>
            ) : (
              <Form.Item name="contractType" rules={[{ required: true, message: '请选择合同类型' }]} noStyle>
                <Select placeholder="请选择合同类型" options={CONTRACT_TYPE_OPTIONS} />
              </Form.Item>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="版本号">
            {mode === 'view' ? item?.version : (
              <Form.Item name="version" noStyle>
                <Input placeholder="如：v1.0" />
              </Form.Item>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="状态">
            {mode === 'view' ? (
              <Tag color={item?.status === 'enabled' ? 'success' : 'default'}>
                {item?.status === 'enabled' ? '启用' : '停用'}
              </Tag>
            ) : (
              <Form.Item name="status" rules={[{ required: true, message: '请选择状态' }]} noStyle>
                <Select placeholder="请选择状态" options={STATUS_OPTIONS} />
              </Form.Item>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="适用范围说明" span={2}>
            {mode === 'view' ? (item?.scopeDescription || '暂无') : (
              <Form.Item name="scopeDescription" noStyle>
                <Input.TextArea placeholder="请输入适用范围说明" rows={2} />
              </Form.Item>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="合同正文" span={3}>
            {mode === 'view' ? (
              renderContentPreview()
            ) : (
              <div>
                <Radio.Group value={contentMode} onChange={(e) => setContentMode(e.target.value)} style={{ marginBottom: 12 }}>
                  <Radio value="online">在线编写</Radio>
                  <Radio value="file">上传文件</Radio>
                </Radio.Group>

                {contentMode === 'file' ? (
                  <div>
                    <Upload.Dragger {...uploadProps} style={{ marginBottom: 12 }}>
                      <p className="ant-upload-drag-icon">
                        <UploadOutlined />
                      </p>
                      <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
                      <p className="ant-upload-hint">支持 Word(.doc/.docx)、PDF(.pdf)、文本(.txt) 格式</p>
                    </Upload.Dragger>
                    {uploadedFile && (
                      <div style={{ padding: 12, background: '#f5f5f5', borderRadius: 4, display: 'flex', alignItems: 'center', gap: 12 }}>
                        {getFileIcon(uploadedFile.type)}
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 500 }}>{uploadedFile.name}</div>
                          <div style={{ fontSize: 12, color: '#666' }}>
                            {uploadedFile.type === 'word' ? 'Word 文档' : uploadedFile.type === 'pdf' ? 'PDF 文档' : '文本文件'}
                          </div>
                        </div>
                        <Button size="small" danger onClick={() => { setUploadedFile(null); setFileList([]); }}>移除</Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <div style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                      <Tooltip title="粗体"><span style={toolbarBtnStyle} onClick={() => execCommand('bold')}><BoldOutlined /></span></Tooltip>
                      <Tooltip title="斜体"><span style={toolbarBtnStyle} onClick={() => execCommand('italic')}><ItalicOutlined /></span></Tooltip>
                      <Tooltip title="下划线"><span style={toolbarBtnStyle} onClick={() => execCommand('underline')}><UnderlineOutlined /></span></Tooltip>
                      <Tooltip title="删除线"><span style={toolbarBtnStyle} onClick={() => execCommand('strikeThrough')}><StrikethroughOutlined /></span></Tooltip>
                      <div style={{ width: 1, height: 20, background: '#d9d9d9', margin: '0 4px' }} />
                      <Tooltip title="左对齐"><span style={toolbarBtnStyle} onClick={() => execCommand('justifyLeft')}><AlignLeftOutlined /></span></Tooltip>
                      <Tooltip title="居中"><span style={toolbarBtnStyle} onClick={() => execCommand('justifyCenter')}><AlignCenterOutlined /></span></Tooltip>
                      <Tooltip title="右对齐"><span style={toolbarBtnStyle} onClick={() => execCommand('justifyRight')}><AlignRightOutlined /></span></Tooltip>
                      <div style={{ width: 1, height: 20, background: '#d9d9d9', margin: '0 4px' }} />
                      <Tooltip title="有序列表"><span style={toolbarBtnStyle} onClick={() => execCommand('insertOrderedList')}><OrderedListOutlined /></span></Tooltip>
                      <Tooltip title="无序列表"><span style={toolbarBtnStyle} onClick={() => execCommand('insertUnorderedList')}><UnorderedListOutlined /></span></Tooltip>
                      <div style={{ width: 1, height: 20, background: '#d9d9d9', margin: '0 4px' }} />
                      <Tooltip title="清除格式"><span style={toolbarBtnStyle} onClick={() => execCommand('removeFormat')}><ClearOutlined /></span></Tooltip>
                      <div style={{ width: 1, height: 20, background: '#d9d9d9', margin: '0 4px' }} />
                      <Dropdown menu={{ items: VARIABLES.map((v, index) => ({ key: `var-${index}`, label: `${v.label} (${v.key})`, onClick: () => insertVariable(v.key) })) }} trigger={['click']}>
                        <Button size="small" icon={<CopyOutlined />}>插入变量</Button>
                      </Dropdown>
                    </div>
                    <div
                      ref={editorRef}
                      contentEditable
                      style={{
                        border: '1px solid #d9d9d9',
                        borderRadius: 4,
                        padding: 12,
                        minHeight: 200,
                        background: '#fff',
                        outline: 'none',
                        lineHeight: 1.6,
                      }}
                      suppressContentEditableWarning
                    />
                  </div>
                )}
              </div>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="备注" span={3}>
            {mode === 'view' ? (item?.remark || '暂无') : (
              <Form.Item name="remark" noStyle>
                <Input.TextArea placeholder="请输入备注" rows={2} />
              </Form.Item>
            )}
          </Descriptions.Item>
        </Descriptions>
      </Form>
    </Modal>
  );
}

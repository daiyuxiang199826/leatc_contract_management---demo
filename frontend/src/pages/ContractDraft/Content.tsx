/**
 * 合同正文起草页
 * 功能：富文本编辑、变量插入、保存、起草完成
 * 规范：使用 contentEditable + 自定义工具栏实现富文本编辑
 */
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Space, App, Typography, Divider, Tooltip, Modal, Select, Dropdown, Upload, message } from 'antd';
import { SaveOutlined, ArrowLeftOutlined, CheckCircleOutlined, UploadOutlined, HistoryOutlined, SwapOutlined, BoldOutlined, ItalicOutlined, UnderlineOutlined, StrikethroughOutlined, OrderedListOutlined, UnorderedListOutlined, AlignLeftOutlined, AlignCenterOutlined, AlignRightOutlined, BgColorsOutlined, ClearOutlined, MenuOutlined, RightOutlined, LeftOutlined, FileWordOutlined, FilePdfOutlined } from '@ant-design/icons';
import { useContractStore } from '../../stores/contractStore';
import styles from './Content.styles.module.css';

const { Title, Text } = Typography;

// 字体大小选项
const fontSizeOptions = [
  { value: '1', label: '12px' },
  { value: '2', label: '14px' },
  { value: '3', label: '16px' },
  { value: '4', label: '18px' },
  { value: '5', label: '24px' },
  { value: '6', label: '32px' },
  { value: '7', label: '48px' },
];

// 字体颜色选项
const fontColors = [
  '#000000', '#434343', '#666666', '#999999', '#B7B7B7', '#CCCCCC', '#EFEFEF', '#F3F3F3', '#FFFFFF',
  '#980000', '#FF0000', '#FF9900', '#FFFF00', '#00FF00', '#00FFFF', '#4A86E8', '#0000FF', '#9900FF',
  '#FF00FF', '#E6B8AF', '#F4CCCC', '#FCE5CD', '#FFF2CC', '#D9EAD3', '#D0E0E3', '#C9DAF8', '#CFE2F3',
];

// 背景颜色选项
const bgColors = [
  '#FFFFFF', '#F3F3F3', '#EFEFEF', '#CCCCCC', '#B7B7B7', '#999999', '#666666', '#434343', '#000000',
  '#E6B8AF', '#F4CCCC', '#FCE5CD', '#FFF2CC', '#D9EAD3', '#D0E0E3', '#C9DAF8', '#CFE2F3', '#EAD1DC',
];

// 行高选项
const lineHeightOptions = [
  { value: '1', label: '1.0' },
  { value: '1.5', label: '1.5' },
  { value: '1.8', label: '1.8' },
  { value: '2', label: '2.0' },
  { value: '2.5', label: '2.5' },
  { value: '3', label: '3.0' },
];

// 占位符变量
const mockVariables = [
  { key: '{{甲方名称}}', description: '甲方单位名称' },
  { key: '{{乙方名称}}', description: '乙方单位名称' },
  { key: '{{合同编号}}', description: '合同编号' },
  { key: '{{签订日期}}', description: '合同签订日期' },
  { key: '{{合同金额}}', description: '合同签订金额' },
  { key: '{{开始日期}}', description: '合同开始日期' },
  { key: '{{结束日期}}', description: '合同结束日期' },
];

export default function ContractDraftContent() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { message, modal } = App.useApp();
  const { currentContract, currentTemplate, fetchContractById, fetchTemplateById, addContract, updateContractContent, finishDrafting } = useContractStore();
  const editorRef = useRef<HTMLDivElement>(null);
  const [lastSaveTime, setLastSaveTime] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [historyVisible, setHistoryVisible] = useState(false);
  const [stats, setStats] = useState({ chars: 0, lines: 0 });
  const [contractId, setContractId] = useState<string | null>(null);
  const [importModalVisible, setImportModalVisible] = useState(false);
  const [importing, setImporting] = useState(false);

  // 判断是否为新建模式
  const isNewContract = id === 'new';
  const mode = searchParams.get('mode'); // 'blank' | 'import' | 'template'
  const templateId = searchParams.get('templateId');

  // 更新统计信息
  const updateStats = React.useCallback(() => {
    if (!editorRef.current) return;
    const text = editorRef.current.innerText || '';
    const chars = text.length;
    const lines = text.split('\n').filter(l => l.trim()).length || 1;
    setStats({ chars, lines });
  }, []);

  // 初始化
  useEffect(() => {
    const initEditor = async () => {
      if (isNewContract) {
        // 新建模式
        if (mode === 'template' && templateId) {
          // 使用范本
          const template = await fetchTemplateById(templateId);
          if (template && editorRef.current) {
            editorRef.current.innerHTML = template.content || '<p>请在此输入合同正文内容...</p>';
            updateStats();
          }
        } else if (mode === 'import') {
          // 导入本地文件模式（暂未实现）
          if (editorRef.current) {
            editorRef.current.innerHTML = '<p style="color: #999;">请点击上方"导入本地文件"按钮上传 Word 或 PDF 文件</p>';
          }
        } else {
          // 空白文档
          if (editorRef.current) {
            editorRef.current.innerHTML = '<p>请在此输入合同正文内容...</p>';
            updateStats();
          }
        }
      } else if (id) {
        // 编辑现有合同
        const contract = await fetchContractById(id);
        if (contract && editorRef.current) {
          setContractId(id);
          editorRef.current.innerHTML = contract.contentText || '<p>请在此输入合同正文内容...</p>';
          updateStats();
        }
      }
    };
    initEditor();
  }, [id, isNewContract, mode, templateId, fetchContractById, fetchTemplateById, updateStats]);

  // 执行编辑命令
  const execCommand = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    updateStats();
  };

  // 保存正文
  const handleSave = async () => {
    if (!editorRef.current) return;

    setSaving(true);
    try {
      const content = editorRef.current.innerHTML;
      const textContent = editorRef.current.innerText || '';

      // 如果是新建合同，先创建合同记录
      let targetId = contractId;
      if (!targetId) {
        const newContract = await addContract({
          contractName: '新合同（请填写名称）',
          status: 'drafting',
          contentText: content,
          contentWordCount: textContent.length,
          contentMode: 'online',
        });
        if (newContract) {
          targetId = newContract.id;
          setContractId(targetId);
        }
      }

      if (targetId) {
        const result = await updateContractContent(targetId, content, textContent.length);
        if (result) {
          const now = new Date();
          setLastSaveTime(now.toLocaleTimeString());
          message.success('保存成功');
        }
      }
    } finally {
      setSaving(false);
    }
  };

  // 完成起草，跳转到合同审批模块
  const handleFinishDrafting = async () => {
    if (!editorRef.current) return;

    const textContent = editorRef.current.innerText || '';

    // 检查正文是否为空
    if (!textContent.trim() || textContent === '请在此输入合同正文内容...') {
      modal.confirm({
        title: '正文为空',
        content: '当前正文内容为空，确定要完成起草吗？',
        okText: '确定',
        cancelText: '取消',
        onOk: () => doFinishDrafting(),
      });
      return;
    }

    await doFinishDrafting();
  };

  // 执行完成起草
  const doFinishDrafting = async () => {
    await handleSave();

    if (!contractId) {
      message.error('请先保存合同');
      return;
    }

    const result = await finishDrafting(contractId);
    if (result) {
      message.success('起草完成，请继续填写合同信息');
      // 跳转到合同审批模块的信息填写页
      navigate(`/contract/approval/edit/${contractId}`);
    }
  };

  // 返回列表
  const handleBack = () => {
    modal.confirm({
      title: '返回列表',
      content: '确定要返回列表吗？未保存的内容将丢失。',
      okText: '确定',
      cancelText: '取消',
      onOk: () => navigate('/contract/draft'),
    });
  };

  // 插入变量
  const handleInsertVariable = (variable: string) => {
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
    editorRef.current?.focus();
  };

  // 颜色选择器渲染
  const renderColorPicker = (colors: string[], command: string) => ({
    items: colors.map(color => ({
      key: color,
      label: (
        <div
          className={styles.colorSwatch}
          style={{
            background: color,
            border: color === '#FFFFFF' ? '1px solid #d9d9d9' : 'none',
          }}
          onClick={() => {
            document.execCommand(command, false, color);
            updateStats();
          }}
        />
      ),
    })),
  });

  // 导入文件处理
  const handleImportFile = (file: File) => {
    const isWord = file.name.endsWith('.doc') || file.name.endsWith('.docx');
    const isPdf = file.name.endsWith('.pdf');

    if (!isWord && !isPdf) {
      message.error('仅支持 Word (.doc/.docx) 或 PDF (.pdf) 文件');
      return false;
    }

    setImporting(true);

    // 模拟文件解析
    setTimeout(() => {
      // 模拟解析后的内容
      const mockContent = `
        <h2 style="text-align: center;">${file.name}</h2>
        <p>此为模拟导入的文件内容。</p>
        <p>实际项目中，需要后端服务解析 Word/PDF 文件并返回 HTML 内容。</p>
        <h3>一、合同双方</h3>
        <p>甲方：{{甲方名称}}</p>
        <p>乙方：{{乙方名称}}</p>
        <h3>二、合同内容</h3>
        <p>根据《中华人民共和国民法典》及相关法律法规，甲乙双方本着平等自愿、诚实信用的原则，经友好协商，就相关事宜达成如下协议：</p>
        <p>1. 合同编号：{{合同编号}}</p>
        <p>2. 合同金额：{{合同金额}}</p>
        <p>3. 合同期限：自 {{开始日期}} 至 {{结束日期}}</p>
        <h3>三、其他条款</h3>
        <p>双方约定的其他条款内容...</p>
      `;

      if (editorRef.current) {
        editorRef.current.innerHTML = mockContent;
        updateStats();
      }

      setImporting(false);
      setImportModalVisible(false);
      message.success(`成功导入文件：${file.name}`);
    }, 1500);

    return false; // 阻止自动上传
  };

  // 页面标题
  const pageTitle = isNewContract
    ? (mode === 'template' ? `使用范本：${currentTemplate?.name || ''}` : '合同正文起草')
    : (currentContract?.contractName || '合同正文起草');

  return (
    <div className={styles.editorContainer}>
      {/* 顶部工具栏 */}
      <div className={styles.topBar}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>返回列表</Button>
          <Divider orientation="vertical" className={styles.dividerVertical} />
          <Text strong>{pageTitle}</Text>
          {lastSaveTime && <Text type="secondary">最后保存：{lastSaveTime}</Text>}
        </Space>
        <Space>
          <Button icon={<HistoryOutlined />} onClick={() => setHistoryVisible(true)}>历史版本</Button>
          <Button icon={<SwapOutlined />}>切换范本</Button>
          <Button icon={<UploadOutlined />} onClick={() => setImportModalVisible(true)}>导入本地文件</Button>
          <Button type="primary" icon={<SaveOutlined />} onClick={handleSave} loading={saving}>保存</Button>
          <Button type="primary" style={{ background: '#52c41a' }} icon={<CheckCircleOutlined />} onClick={handleFinishDrafting} loading={saving}>起草完成，发起审批</Button>
        </Space>
      </div>

      {/* 富文本编辑器工具栏 */}
      <div className={styles.toolbar}>
        {/* 字体大小 */}
        <Select
          defaultValue="3"
          style={{ width: 80 }}
          size="small"
          options={fontSizeOptions}
          onChange={(v) => execCommand('fontSize', v)}
        />
        
        {/* 行高 */}
        <Select
          defaultValue="1.8"
          style={{ width: 80 }}
          size="small"
          options={lineHeightOptions}
          onChange={(v) => {
            if (editorRef.current) {
              document.execCommand('styleWithCSS', false, 'true');
              document.execCommand('insertHTML', false, `<span style="line-height: ${v}">${editorRef.current.innerHTML}</span>`);
            }
          }}
        />

        <Divider orientation="vertical" className={styles.dividerVertical} />

        {/* 格式按钮 */}
        <Tooltip title="加粗 (Ctrl+B)">
          <div className={styles.toolbarBtn} onClick={() => execCommand('bold')}><BoldOutlined /></div>
        </Tooltip>
        <Tooltip title="斜体 (Ctrl+I)">
          <div className={styles.toolbarBtn} onClick={() => execCommand('italic')}><ItalicOutlined /></div>
        </Tooltip>
        <Tooltip title="下划线 (Ctrl+U)">
          <div className={styles.toolbarBtn} onClick={() => execCommand('underline')}><UnderlineOutlined /></div>
        </Tooltip>
        <Tooltip title="删除线">
          <div className={styles.toolbarBtn} onClick={() => execCommand('strikeThrough')}><StrikethroughOutlined /></div>
        </Tooltip>

        <Divider orientation="vertical" className={styles.dividerVertical} />

        {/* 字体颜色 */}
        <Dropdown menu={renderColorPicker(fontColors, 'foreColor')} trigger={['click']}>
          <Tooltip title="字体颜色">
            <div className={styles.toolbarBtn}><BgColorsOutlined /></div>
          </Tooltip>
        </Dropdown>

        {/* 背景颜色 */}
        <Dropdown menu={renderColorPicker(bgColors, 'hiliteColor')} trigger={['click']}>
          <Tooltip title="背景颜色">
            <div className={styles.toolbarBtn} style={{ background: '#FFFF00' }}><BgColorsOutlined /></div>
          </Tooltip>
        </Dropdown>

        <Divider orientation="vertical" className={styles.dividerVertical} />

        {/* 对齐方式 */}
        <Tooltip title="左对齐">
          <div className={styles.toolbarBtn} onClick={() => execCommand('justifyLeft')}><AlignLeftOutlined /></div>
        </Tooltip>
        <Tooltip title="居中对齐">
          <div className={styles.toolbarBtn} onClick={() => execCommand('justifyCenter')}><AlignCenterOutlined /></div>
        </Tooltip>
        <Tooltip title="右对齐">
          <div className={styles.toolbarBtn} onClick={() => execCommand('justifyRight')}><AlignRightOutlined /></div>
        </Tooltip>
        <Tooltip title="两端对齐">
          <div className={styles.toolbarBtn} onClick={() => execCommand('justifyFull')}><MenuOutlined /></div>
        </Tooltip>

        <Divider orientation="vertical" className={styles.dividerVertical} />

        {/* 缩进 */}
        <Tooltip title="减少缩进">
          <div className={styles.toolbarBtn} onClick={() => execCommand('outdent')}><LeftOutlined /></div>
        </Tooltip>
        <Tooltip title="增加缩进">
          <div className={styles.toolbarBtn} onClick={() => execCommand('indent')}><RightOutlined /></div>
        </Tooltip>

        <Divider orientation="vertical" className={styles.dividerVertical} />

        {/* 列表 */}
        <Tooltip title="有序列表">
          <div className={styles.toolbarBtn} onClick={() => execCommand('insertOrderedList')}><OrderedListOutlined /></div>
        </Tooltip>
        <Tooltip title="无序列表">
          <div className={styles.toolbarBtn} onClick={() => execCommand('insertUnorderedList')}><UnorderedListOutlined /></div>
        </Tooltip>

        <Divider orientation="vertical" className={styles.dividerVertical} />

        {/* 清除格式 */}
        <Tooltip title="清除格式">
          <div className={styles.toolbarBtn} onClick={() => execCommand('removeFormat')}><ClearOutlined /></div>
        </Tooltip>
      </div>

      {/* 编辑区域 */}
      <div className={styles.editorBody}>
        {/* 左侧面板 - 章节大纲和统计 */}
        <div className={`${styles.sidePanel} ${styles.leftPanel}`}>
          <Title level={5}>章节大纲</Title>
          <div style={{ color: '#999', fontSize: 13 }}>（暂无章节导航）</div>
          <Divider />
          <Title level={5}>统计信息</Title>
          <div style={{ fontSize: 13 }}>
            <div>字数：{stats.chars}</div>
            <div>行数：{stats.lines}</div>
          </div>
        </div>

        {/* 中间编辑器 */}
        <div className={styles.editorArea}>
          <div
            ref={editorRef}
            contentEditable
            className={styles.editorContent}
            onInput={updateStats}
          />
        </div>

        {/* 右侧面板 - 变量 */}
        <div className={`${styles.sidePanel} ${styles.rightPanel}`}>
          <Title level={5}>占位符变量</Title>
          <Text type="secondary" style={{ fontSize: 12 }}>点击插入到正文</Text>
          <Divider />
          <Space orientation="vertical" style={{ width: '100%' }}>
            {mockVariables.map(v => (
              <Tooltip key={v.key} title={v.description}>
                <Button size="small" block onClick={() => handleInsertVariable(v.key)} style={{ textAlign: 'left' }}>{v.key}</Button>
              </Tooltip>
            ))}
          </Space>
        </div>
      </div>

      {/* 历史版本弹窗 */}
      <Modal title="历史版本" open={historyVisible} onCancel={() => setHistoryVisible(false)} footer={null} width={600}>
        <div style={{ textAlign: 'center', color: '#999', padding: 24 }}>暂无历史版本记录</div>
      </Modal>

      {/* 导入本地文件弹窗 */}
      <Modal
        title="导入本地文件"
        open={importModalVisible}
        onCancel={() => setImportModalVisible(false)}
        footer={null}
        width={500}
      >
        <div style={{ marginBottom: 16 }}>
          <Text>支持导入 Word (.doc/.docx) 或 PDF (.pdf) 文件，导入后文件内容将显示在编辑器中。</Text>
        </div>
        <Space orientation="vertical" style={{ width: '100%' }} size="large">
          <Upload.Dragger
            beforeUpload={handleImportFile}
            showUploadList={false}
            accept=".doc,.docx,.pdf"
            disabled={importing}
          >
            <p className="ant-upload-drag-icon">
              <FileWordOutlined style={{ fontSize: 48, color: '#1890ff' }} />
            </p>
            <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            <p className="ant-upload-hint">支持 .doc, .docx, .pdf 格式文件</p>
          </Upload.Dragger>
          {importing && (
            <div style={{ textAlign: 'center', color: '#1890ff' }}>
              正在解析文件内容，请稍候...
            </div>
          )}
        </Space>
      </Modal>
    </div>
  );
}

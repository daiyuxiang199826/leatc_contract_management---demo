import { useState, useEffect } from 'react';
import { Card } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import type { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor';
import '@wangeditor/editor/dist/css/style.css';
import styles from './SignatureOpinion.module.css';

interface SignatureOpinionProps {
  value: string;
  onChange: (value: string) => void;
}

export function SignatureOpinion({ value, onChange }: SignatureOpinionProps) {
  const [editor, setEditor] = useState<IDomEditor | null>(null);

  // 图片压缩函数
  const compressImage = (file: File, maxWidth: number): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ratio = img.width > maxWidth ? maxWidth / img.width : 1;
          canvas.width = img.width * ratio;
          canvas.height = img.height * ratio;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  // 编辑器配置
  const editorConfig: Partial<IEditorConfig> = {
    placeholder: '请输入签字意见',
    MENU_CONF: {
      fontSize: {
        fontSizeList: ['12px', '14px', '16px', '18px', '20px'],
      },
      uploadImage: {
        // 自定义上传：压缩后转 base64
        customUpload: async (file: File, insertFn: (url: string) => void) => {
          const compressed = await compressImage(file, 600);
          insertFn(compressed);
        },
      },
    },
  };

  // 工具栏配置
  const toolbarConfig: Partial<IToolbarConfig> = {
    toolbarKeys: [
      'bold',
      'italic',
      'underline',
      'through',
      'color',
      'bgColor',
      'fontSize',
      'bulletedList',
      'numberedList',
      'justifyLeft',
      'justifyCenter',
      'justifyRight',
      'emotion',
      'uploadImage',
      'divider',
    ],
  };

  // 编辑器创建
  useEffect(() => {
    return () => {
      if (editor) {
        editor.destroy();
      }
    };
  }, [editor]);

  // 内容变化回调
  const handleChange = (editor: IDomEditor) => {
    const html = editor.getHtml();
    onChange(html);
  };

  return (
    <div className={styles.signatureWrapper}>
      <Card
        size="small"
        className={styles.signatureCard}
        title={
          <span className={styles.signatureTitle}>
            <EditOutlined className={styles.signatureTitleIcon} />
            签字意见
          </span>
        }
      >
        <div className={styles.editorWrapper}>
          <Toolbar
            editor={editor}
            defaultConfig={toolbarConfig}
            mode="simple"
            className={styles.toolbar}
          />
          <Editor
            defaultConfig={editorConfig}
            value={value}
            onCreated={setEditor}
            onChange={handleChange}
            mode="simple"
            className={styles.editor}
          />
        </div>
      </Card>
    </div>
  );
}
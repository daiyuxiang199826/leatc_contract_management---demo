import { forwardRef } from 'react';
import { Form, Input, Select, DatePicker, Slider, Row, Col, InputNumber } from 'antd';
import type { FormInstance } from 'antd';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

export interface FilterFieldConfig {
  name: string;
  label: string;
  type: 'input' | 'select' | 'date' | 'dateRange' | 'slider' | 'inputNumber';
  options?: { label: string; value: string }[];
  placeholder?: string;
  fixed?: boolean;
  span?: number;
  props?: Record<string, unknown>;
  min?: number;
  max?: number;
}

interface ListFilterProps {
  fields: FilterFieldConfig[];
  fixedFields?: FilterFieldConfig[];
  expanded: boolean;
}

const LABEL_COL_SPAN = 6;
const WRAPPER_COL_SPAN = 18;
const DEFAULT_FIELD_COL_SPAN = 8;

function renderField(field: FilterFieldConfig) {
  const placeholder = field.placeholder || `请${field.type === 'select' ? '选择' : '输入'}${field.label}`;

  switch (field.type) {
    case 'input':
      return <Input placeholder={placeholder} allowClear size="small" />;
    case 'select':
      return (
        <Select placeholder={placeholder} allowClear options={field.options} size="small" />
      );
    case 'date':
      return (
        <DatePicker
          placeholder={placeholder}
          style={{ width: '100%' }}
          size="small"
          format="YYYY-MM-DD"
          valueFormat="YYYY-MM-DD"
        />
      );
    case 'dateRange':
      return (
        <RangePicker
          style={{ width: '100%' }}
          size="small"
          format="YYYY-MM-DD"
          valueFormat="YYYY-MM-DD"
        />
      );
    case 'slider':
      return <Slider size="small" {...field.props} />;
    case 'inputNumber':
      return <InputNumber placeholder={placeholder} style={{ width: '100%' }} size="small" min={field.min} max={field.max} />;
    default:
      return <Input placeholder={placeholder} allowClear size="small" />;
  }
}

const ListFilter = forwardRef<FormInstance, ListFilterProps>(
  ({ fields, fixedFields, expanded }, ref) => {
    // 确保 fields 有值
    const safeFields = fields || [];
    
    // 如果提供了 fixedFields，使用它来确定固定显示的字段
    // 否则使用 field.fixed 属性
    const visibleFields = expanded 
      ? safeFields 
      : (fixedFields ? fixedFields : safeFields.filter((f) => f.fixed));

    // 为日期类型字段设置初始值，避免 isValid 错误
    const initialValues: Record<string, unknown> = {};
    safeFields.forEach((field) => {
      if (field.type === 'date') {
        initialValues[field.name] = null;
      } else if (field.type === 'dateRange') {
        initialValues[field.name] = null;
      }
    });

    return (
      <Form ref={ref} layout="horizontal" size="small" initialValues={initialValues}>
        <Row gutter={16}>
          {visibleFields.map((field) => (
            <Col span={field.span || DEFAULT_FIELD_COL_SPAN} key={field.name}>
              <Form.Item
                name={field.name}
                label={field.label}
                labelCol={{ span: LABEL_COL_SPAN }}
                wrapperCol={{ span: WRAPPER_COL_SPAN }}
                style={{ marginBottom: 4 }}
              >
                {renderField(field)}
              </Form.Item>
            </Col>
          ))}
        </Row>
      </Form>
    );
  }
);

ListFilter.displayName = 'ListFilter';

export default ListFilter;
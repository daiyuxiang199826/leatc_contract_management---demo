# 规范审核检查清单

> **用途**：模块审核、整体体检、定期合规性检查的统一依据
> **来源**：基于 `.trae/rules/00-总览.md` v1.1（107 项）+ 对照 6 个规则文件补全遗漏项，逐条展开为可独立判定的检查点，共 295 项
> **维护规则**：`.trae/rules/` 规则文件更新时，本清单需同步对齐
> **使用方式**：审核会话开场白中引用本文件作为审核依据，AI 逐条核对并输出 PASS/FAIL 报告

---

## 使用说明

1. **检查时机**：新增模块开发完成后、代码审查时、定期合规性检查
2. **检查方式**：按分类逐一核对，优先使用 Grep 命令做机械检测，无法 Grep 的读代码判断
3. **记录结果**：每项标记 ✅ PASS / ❌ FAIL（FAIL 需记录位置和建议）
4. **严重程度**：🔴 重要项（结构性问题）/ 🟡 次要项（一致性问题）/ ⚪ 特殊场景项

---

## 一、代码规范（02-代码规范.md）

### 1.1 Import 路径规范

- [ ] 🔴 全局引用使用 `@/` 别名（禁止 `from '../../types'`、`from '../../stores'`、`from '../../hooks'`、`from '../../components'`、`from '../../styles'`）
- [ ] 🔴 项目级引用使用 `@/` 别名（禁止 `../../../` 相对路径）
- [ ] 🟡 模块内引用使用相对路径（`./components`、`../shared/constants` 为正确）
- [ ] 🟡 Import 顺序遵循 6 级规范（React→第三方→全局→项目级→模块内→类型）

**Grep**：
```bash
grep -rn "from '../../" frontend/src/pages --include="*.tsx"
grep -rn "from '../../../" frontend/src/pages --include="*.tsx"
```

### 1.2 Import Type 规范（verbatimModuleSyntax）

- [ ] 🟡 类型导入使用 `import type`
- [ ] 🟡 类型导入放在 import 语句最后

### 1.3 Ant Design 上下文规范

- [ ] 🔴 使用 `App.useApp()` 获取 message（禁止 `import { message } from 'antd'`）
- [ ] 🔴 使用 `App.useApp()` 获取 notification（禁止 `import { notification } from 'antd'`）
- [ ] 🟡 使用 `App.useApp()` 获取 modal

**Grep**：
```bash
grep -rn "import { message } from 'antd'" frontend/src/pages
grep -rn "import { notification } from 'antd'" frontend/src/pages
```

### 1.4 类型定义规范

- [ ] 🔴 禁止使用 `any`（`: any`、`<any>`）
- [ ] 🟡 多模块共用类型放在 `src/types/index.d.ts`
- [ ] 🟡 模块级类型放在 `shared/types.ts`（`ModalMode`、`ActiveTab` 不应定义在全局）
- [ ] 🟡 **类型与常量分离**：类型放 `shared/types.ts`，运行时常量放 `shared/constants.ts`，不混在同一文件

**Grep**：
```bash
grep -rn ": any" frontend/src --include="*.ts" --include="*.tsx"
grep -rn "<any>" frontend/src --include="*.ts" --include="*.tsx"
```

### 1.5 STATUS_MAP 规范

- [ ] 🔴 STATUS_MAP 全局唯一定义在 `src/constants.ts`（禁止模块内重复定义）
- [ ] 🔴 模块从 `@/constants` 引入 STATUS_MAP（禁止 `from './constants'`）
- [ ] 🟡 页面显示标签统一为"单据状态"（禁止"状态"、"审批状态"等）
- [ ] 🟡 非单据状态类字段不得使用 `WorkflowStatus` 类型

**Grep**：
```bash
grep -rn "STATUS_MAP" frontend/src --include="*.ts"
```

### 1.6 枚举颜色映射规范

- [ ] 🟡 跨模块颜色映射放在 `src/constants.ts` 或 `src/constants/` 子目录
- [ ] 🟡 模块级颜色映射放在 `shared/constants.ts`
- [ ] 🟡 颜色映射命名格式 `{FIELD_NAME}_COLOR`（如 `PROJECT_STATUS_COLOR`）
- [ ] 🟡 **三层分层引用正确**：全局/页面组共享/模块独有，不跨级引用

### 1.7 组件规范

- [ ] 🔴 使用函数式组件 + Hooks（禁止 class 组件）
- [ ] 🟡 组件使用 `export default function` 导出
- [ ] 🟡 Store 数据通过 `useXxxStore()` 获取（禁止组件内直接调用 API）

### 1.8 组件拆分原则

- [ ] 🟡 单文件超 300 行应提取独立子组件
- [ ] 🟡 同一逻辑在 ≥2 个页面使用应提升到 `components/` 公共目录
- [ ] 🟡 同一逻辑在同一页面出现 ≥2 次应提取到页面内 `components/`
- [ ] 🟡 JSX 嵌套超 5 层应拆分子组件

### 1.9 条件渲染规范

- [ ] 🟡 单条件用 `{show && <Comp />}`（条件可能为 0 时用 `> 0` 显式转 Boolean）
- [ ] 🟡 双分支用 `{show ? <A /> : <B />}`
- [ ] 🟡 ≥3 分支提取变量或映射对象（禁止三元嵌套）

### 1.10 特定场景命名

- [ ] 🟡 弹窗组件 `{Entity}Modal.tsx`（如 `UnitModal.tsx`）
- [ ] 🟡 页面组件 `FormPage.tsx`/`DetailPage.tsx`（禁止 `Create.tsx`/`Edit.tsx`/`Detail.tsx`/`Content.tsx`）
- [ ] 🟡 表单组件 `{Entity}Form.tsx`（如 `ProjectForm.tsx`）
- [ ] 🟡 详情组件 `{Entity}Detail.tsx`（如 `ProjectDetail.tsx`）
- [ ] 🟡 明细表编辑 `{Entity}EditTable.tsx`（如 `PhaseEditTable.tsx`）
- [ ] 🟡 流程操作 API 命名 `submitXxx`/`approveXxx`/`rejectXxx`/`withdrawXxx`
- [ ] 🟡 CSS Modules 类名 camelCase（如 `.loginBg`、`.sidebarMenuScroll`）
- [ ] 🟡 ModalMode 类型 `'create' | 'edit' | 'view'`、PageMode 类型 `'create' | 'edit'`

---

## 二、项目结构（02-代码规范.md）

### 2.1 模块目录结构匹配

- [ ] 🔴 模块目录位于 `pages/{ModuleName}/`，PascalCase 命名
- [ ] 🔴 含 `index.tsx`、`components/`、`shared/` 三个核心部分
- [ ] 🔴 `components/index.ts` 存在并正确导出（`export { XxxModal } from './XxxModal'`）
- [ ] 🔴 `shared/` 下有 `constants.ts`、`types.ts`、`columns.tsx`、`filterConfig.ts`
- [ ] 🔴 **结构匹配五种模式之一**：
  - 弹窗模式：`{Entity}Modal.tsx`
  - 页面模式：`FormPage.tsx` + `DetailPage.tsx` + `{Entity}Form.tsx` + `{Entity}Detail.tsx`
  - 混合模式：`{Entity}Modal.tsx` + `DetailPage.tsx` + `{Entity}Detail.tsx`
  - 多页面复杂模块：多个 `{PageName}.tsx`
  - 多业务对象 + Tab 容器：多个独立业务对象 + 容器 `index.tsx`
- [ ] 🔴 含明细表的页面模式有 `{Entity}EditTable.tsx`
- [ ] 🟡 `shared/index.ts` 存在并正确导出（多页面复杂模块必需）

### 2.2 文件命名规范

- [ ] 🟡 组件文件 PascalCase（`UnitModal.tsx` 而非 `unitModal.tsx`）
- [ ] 🟡 API 文件 camelCase（`cooperation.ts` 而非 `Cooperation.ts`）
- [ ] 🟡 Store 文件 camelCase + Store 后缀（`cooperationStore.ts`）
- [ ] 🟡 Hook 文件 use 前缀 + camelCase（`useListPage.ts`）
- [ ] 🟡 类型文件固定命名 `index.d.ts`（全局）/ `types.ts`（模块级）
- [ ] 🟡 CSS Modules 固定命名 `styles.module.css`

### 2.3 变量/组件命名

- [ ] 🟡 React 组件 PascalCase
- [ ] 🟡 函数/方法 camelCase
- [ ] 🟡 导出常量 UPPER_SNAKE_CASE（`STATUS_MAP` 而非 `statusMap`）
- [ ] 🟡 类型/接口 PascalCase（`User` 而非 `user`）

### 2.4 API 函数命名

- [ ] 🔴 禁止 `Item` 后缀（`createXxxItem`、`deleteXxxItem` 错误）
- [ ] 🔴 正确命名模式：`getXxxList`、`getXxxDetail`、`createXxx`、`updateXxx`、`deleteXxx`

---

## 三、列表页规范（04-列表页.md）

### 3.1 全局字体

- [ ] 🟡 全局字体 13px（`global.css` 中 `body { font-size: 13px }`）
- [ ] 🟡 `theme.ts` 不设置 `token.fontSize`

### 3.2 样式引用规范

- [ ] 🔴 文件顶部 `import '@/styles/listPage.css'`
- [ ] 🔴 从 `@/styles/listPage` 引入布局常量（`listContainerStyle`、`toolbarStyle`、`filterAreaStyle`、`tableWrapperStyle`、`scrollbarTrackStyle`、`paginationStyle` 等）
- [ ] 🟡 禁止自行定义布局样式常量
- [ ] 🟡 `.tableWrapper`/`.scrollbarTrack` 不设置 `scrollbar-width`/`scrollbar-color`

### 3.3 三层骨架布局

- [ ] 🔴 使用 `listContainerStyle` 外层弹性容器
- [ ] 🔴 布局顺序：`listContainerStyle` → 工具栏 → 筛选区 → `tableWrapper` → `scrollbarTrack` → 分页
- [ ] 🔴 工具栏使用 `toolbarStyle`（`flexShrink: 0`）
- [ ] 🔴 筛选区使用 `filterAreaStyle`（`flexShrink: 0`）
- [ ] 🔴 内容区使用 `tableWrapperStyle`（`flex: 1`, `minHeight: 0`）
- [ ] 🔴 滚动条轨道使用 `scrollbarTrackStyle`（`height: 10`）
- [ ] 🔴 分页区使用 `paginationStyle`（`height: 32`）

### 3.4 三 Hook 组合

- [ ] 🔴 使用 `useListPage<T>` Hook（`@/hooks/useListPage`）
- [ ] 🔴 使用 `useTableHeight()` Hook（`@/hooks/useTableHeight`）
- [ ] 🔴 使用 `useHorizontalScroll()` Hook（`@/hooks/useHorizontalScroll`）—— **卡片模式例外**
- [ ] 🔴 集成顺序固定：useListPage → useTableHeight → useHorizontalScroll → useXxxStore
- [ ] 🟡 卡片模式不使用 `useHorizontalScroll`

### 3.5 四种布局类型匹配

- [ ] 🔴 页面应属于四种布局之一：表格/卡片/Tab/树+表
- [ ] 🟡 标准表格式：`<Table scroll={{ x: 'max-content' }}>` + 路由跳转弹窗
- [ ] 🟡 标准卡片式：CSS Grid `repeat(auto-fill, minmax(280px, 1fr))` + 路由跳转弹窗
- [ ] 🟡 Tab 列表：两种模式（不带数量/带数量）实现正确
- [ ] 🟡 树+表格式：树面板 260px、两级过滤、树状态由 Store 管理

### 3.6 useListPage Hook 使用

- [ ] 🔴 所有列表页使用 useListPage Hook
- [ ] 🔴 泛型类型 `T` 必须有 `id: string` 字段
- [ ] 🟡 解构 `filterValues` 和 `appliedKeyword`（用于空状态判断）
- [ ] 🔴 禁止独立 useState 替代 useListPage（分页/筛选/关键字/选中行/弹窗）
- [ ] 🟡 `handleFilter` 自动清空选中行（不需手动 clearSelectedRowKeys）
- [ ] 🟡 `handleReset` 清空全部状态（筛选+关键字+选中行+分页）
- [ ] 🟡 Tab 切换时调用 `clearSelectedRowKeys()` + `handlePageChange(1, pageSize)`
- [ ] 🔴 弹窗关闭使用 `closeModal()`（禁止 `setModalOpen(false)`）
- [ ] 🟡 分页变化使用 `handlePageChange`（禁止手动 `setCurrent` + `setPageSize`）

**Grep**：
```bash
grep -rn "setModalOpen(false)" frontend/src/pages
grep -rn "useState.*current\|useState.*pageSize" frontend/src/pages
```

### 3.7 Table 属性规范

- [ ] 🔴 使用 `defaultTableProps`（`size: 'small'`、`rowKey: 'id'`、`pagination: false`）
- [ ] 🔴 `scroll={{ x: 'max-content' }}`
- [ ] 🔴 禁止使用 `scroll.y`（用 CSS `position: sticky` 固定表头）

**Grep**：
```bash
grep -rn "scroll.*y" frontend/src/pages
```

### 3.8 表格列规范

- [ ] 🟡 每列固定 `width`
- [ ] 🟡 长文本列 `ellipsis: true`
- [ ] 🔴 单据状态列固定在最后一列（操作列左侧）
- [ ] 🔴 单据状态列使用 `STATUS_MAP` + `Tag` 渲染
- [ ] 🟡 枚举字段使用对应颜色映射 + `Tag` 渲染
- [ ] 🟡 金额列 `align: 'right'` + `formatAmount` 格式化 + `showSymbol: false`
- [ ] 🟡 日期列宽度 120，居中对齐
- [ ] 🔴 操作列 `fixed: 'right'`
- [ ] 🔴 操作列按钮**不含图标**（仅文字：查看/编辑/删除）—— **卡片模式例外**
- [ ] 🟡 删除/作废等危险操作使用 `Popconfirm` 二次确认

**Grep**：
```bash
grep -rn "icon=" frontend/src/pages/*/shared/columns.tsx
grep -rn "align: 'right'" frontend/src/pages/*/shared/columns.tsx
grep -rn "formatAmount" frontend/src/pages
```

### 3.9 空状态规范

- [ ] 🟡 使用 `Empty` 组件（禁止纯文本"暂无数据"）
- [ ] 🟡 区分初始空数据（"暂无数据"）与筛选无结果（"未找到匹配数据，请调整筛选条件"）
- [ ] 🟡 通过 `hasFilter`（`appliedKeyword !== ''` 或 `filterValues` 有值）判断

### 3.10 筛选区（ListFilter）

- [ ] 🔴 使用 `@/components/ListFilter` 组件
- [ ] 🔴 筛选字段配置在 `shared/filterConfig.ts` 的 `filterFields` 数组
- [ ] 🟡 字段类型规范（`select`/`input`/`date`/`dateRange`/`slider`/`amountRange`）
- [ ] 🔴 固定显示字段使用 `fixed: true`（禁止 `visible`、`alwaysShow`）
- [ ] 🟡 仅当存在非 `fixed` 字段时显示"展开/收起筛选"按钮（`hasExpandableFields`）
- [ ] 🟡 Tab 已承担分类的字段不在筛选区重复出现
- [ ] 🟡 `filterFormRef` 传递给 `ListFilter` 的 `ref` 属性

### 3.11 工具栏规范

- [ ] 🟡 关键字查询位于工具栏最左侧
- [ ] 🟡 关键字查询宽度 240px，`prefix={<SearchOutlined />}`，`onPressEnter={handleFilter}`
- [ ] 🟡 关键字查询 Tooltip 规范（≥2 字段显示 Tooltip，1 字段不显示）
- [ ] 🟡 关键字查询 `allowClear` 调用 `clearKeywordAndFilter()`
- [ ] 🟡 新建按钮 `type="primary" icon={<PlusOutlined />}`
- [ ] 🟡 批量删除按钮 `danger icon={<DeleteOutlined />} disabled={selectedRowKeys.length === 0}`
- [ ] 🟡 展开按钮 `DownOutlined`/`UpOutlined`

### 3.12 分页规范

- [ ] 🟡 `size="small"`
- [ ] 🟡 `showSizeChanger`、`showTotal={t => '共 ${t} 条'}`
- [ ] 🟡 表格类 `pageSizeOptions: [10, 20, 50]`、`defaultPageSize: 20`
- [ ] 🟡 卡片类 `pageSizeOptions: [12, 24, 48]`、`defaultPageSize: 12`

### 3.13 横向滚动条规范

- [ ] 🔴 使用 `useHorizontalScroll` Hook 同步表格与外部滚动条（卡片模式除外）
- [ ] 🔴 使用 `scrollbarTrackStyle` 布局常量
- [ ] 🔴 禁止 `scroll.y`（已在 3.7 列出）

### 3.14 Tab 子页面资源组织

- [ ] 🟡 多 Tab 共享的 columns/filterConfig 放在 `shared/`，不重复定义
- [ ] 🟡 各 Tab 仅保留差异化的 Modal 和 TabContent 组件

### 3.15 卡片模式全选规范

- [ ] ⚪ 卡片模式使用手动 Checkbox + 聚合当前页 ID（禁止 Ant Design `rowSelection`）
- [ ] ⚪ 选中状态通过 CSS Module `.cardSelected` 控制（禁止内联 style）

### 3.16 弹窗模式选择

- [ ] 🔴 弹窗 vs 页面判断正确（字段 ≤10 用弹窗，>10 或含明细表/需独立 URL 用页面）
- [ ] 🟡 三种弹窗模式匹配：
  - 路由跳转（`navigate('/create')`）—— 表格/卡片布局
  - 内联弹窗 useListPage `modalState` —— 树+表布局
  - 内联弹窗独立 useState —— Tab 子页面

### 3.17 颜色常量分层

- [ ] 🟡 全局级（`src/constants.ts`）：跨模块使用
- [ ] 🟡 页面组共享级（`src/constants/standardList.ts`、`src/constants/tabList.ts`）：同组页面使用
- [ ] 🟡 模块独有级（`shared/constants.ts`）：仅本模块使用

---

## 四、状态管理规范（03-前端规范.md 第二章）

### 4.1 状态分离原则

- [ ] 🔴 全局状态使用 Zustand Store（用户信息/权限等禁止放组件 useState）
- [ ] 🔴 UI 状态使用 useListPage（分页/筛选/弹窗禁止独立 useState）
- [ ] 🟡 局部状态使用 useState

### 4.2 Loading 状态

- [ ] 🔴 使用 `listLoading`（列表加载）和 `mutationLoading`（增删改）两个状态
- [ ] 🔴 禁止单一 `loading` 字段
- [ ] 🟡 页面组件正确解构（`const { listLoading, mutationLoading } = useXxxStore()`）

### 4.3 Store 方法命名

- [ ] 🔴 Store 文件位于 `stores/{moduleName}Store.ts`
- [ ] 🔴 方法命名：`fetchXxx`/`fetchItems`、`addXxx`/`addItem`、`editXxx`/`editItem`、`removeXxx`/`removeItem`
- [ ] 🔴 页面模式额外方法：`fetchDetail`，状态含 `currentItem`、`detailLoading`
- [ ] 🔴 变更方法返回 `Promise<void>`（禁止返回具体数据）
- [ ] 🔴 Store 数据通过 `useXxxStore()` 获取（禁止组件内直接调用 API）

### 4.4 错误处理

- [ ] 🔴 `fetchXxx` 静默处理（不重新抛出，设置 `error` 状态）
- [ ] 🔴 `addXxx`/`editXxx`/`removeXxx` 重新抛出错误（让页面层感知）
- [ ] 🔴 页面层 `useEffect` 监听 `error`，有错时 `message.error(error)` 提示
- [ ] 🟡 创建/编辑成功 `message.success`，失败时弹窗保持打开可重试
- [ ] 🟡 删除失败不关闭 `Popconfirm`，可重试
- [ ] 🟡 表单校验失败由 Ant Design 自动显示，`catch` 块不重复提示

### 4.5 Store 服务端分页（如适用）

- [ ] 🟡 含 `total` 字段
- [ ] 🟡 `fetchXxx(params?: { keyword?, pageNum?, pageSize? })` 签名

### 4.6 符号重命名传播

- [ ] 🟡 重命名 Store 字段/方法/API 函数/类型字段时，全局搜索同步更新所有引用处

---

## 五、API 层规范（03-前端规范.md 第三章）

### 5.1 API 函数签名

- [ ] 🔴 `getXxxList(): Promise<ApiResponse<Xxx[]>>`
- [ ] 🔴 `getXxxDetail(id: string): Promise<ApiResponse<Xxx>>`
- [ ] 🔴 `createXxx(data: Omit<Xxx, 'id'>): Promise<ApiResponse<Xxx>>`（禁止 `Partial<T>`）
- [ ] 🔴 `updateXxx(id: string, data: Partial<Xxx>): Promise<ApiResponse<Xxx>>`
- [ ] 🔴 `deleteXxx(id: string): Promise<ApiResponse<void>>`（禁止 `ApiResponse<null>`）

### 5.2 API 实现

- [ ] 🟡 原型阶段用 Mock（`delay` 模拟），对接后端替换为 `request` 调用，签名不变
- [ ] 🟡 `request.ts` 统一处理 HTTP 错误和业务错误（`success: false`）

### 5.3 request.ts 配置

- [ ] 🟡 `baseURL: import.meta.env.VITE_API_BASE_URL || '/api'`
- [ ] 🟡 `timeout: 15000`
- [ ] 🟡 请求拦截器附加 `Authorization: Bearer ${token}`
- [ ] 🟡 响应拦截器 401 处理（原型阶段可不实现）

### 5.4 弹窗职责分离

- [ ] 🔴 弹窗组件 `handleOk` 仅做校验 + 数据转换，回调 `onOk(submitData)`
- [ ] 🔴 页面层 `onOk` 回调处理业务逻辑（Store 调用/提示/关闭）
- [ ] 🔴 禁止弹窗组件内直接调用 Store 方法

---

## 六、样式规范（03-前端规范.md 第四章）

### 6.1 样式方案

- [ ] 🔴 禁用 Tailwind（`package.json` 无 `tailwindcss` 依赖）
- [ ] 🔴 CSS Modules 承接静态样式
- [ ] 🔴 内联样式仅限动态值（条件样式、状态切换、计算值）
- [ ] 🔴 静态布局/尺寸/颜色禁止内联（必须迁移到 CSS Modules）
- [ ] 🔴 Card 分组标题使用 `.section-title` 类（3px 色条 + `var(--primary-color)`）

### 6.2 样式文件位置

- [ ] 🟡 系统级样式在 `styles/global.css`
- [ ] 🟡 功能模块级样式在 `styles/listPage.css`
- [ ] 🟡 页面级样式在 `pages/{PageName}/styles.module.css`
- [ ] 🟡 组件级样式在 `components/{ComponentName}/styles.module.css`

### 6.3 CSS Modules 与 Ant Design

- [ ] 🟡 覆盖 Ant Design 样式使用 `:global()` 穿透
- [ ] 🟡 CSS 变量定义在 `:root`（`--primary-color` 等）

### 6.4 Ant Design 主题

- [ ] 🟡 `theme.ts` 不设置 `token.fontSize`（全局字体由 `global.css` 控制）
- [ ] 🟡 Table token 配置（`headerBg`、`rowHoverBg`、`cellPadding*`）

---

## 七、弹窗规范（05-表单与弹窗.md 第一章）

### 7.1 Modal 属性

- [ ] 🔴 `destroyOnHidden: true`
- [ ] 🔴 `width` 使用 `defaultModalWidth` 或按列数选择（1列500/2列750/3列950/4列1150）
- [ ] 🔴 `open={modalOpen}`、`onCancel={closeModal}`

### 7.2 三种模式

- [ ] 🟡 `create` 模式标题"新建{模块名}"，footer [取消][确定]
- [ ] 🟡 `edit` 模式标题"编辑{模块名}"，footer [取消][确定]
- [ ] 🟡 `view` 模式标题"{模块名}详情"，footer [关闭]
- [ ] 🟡 页面模式（FormPage）按钮用"保存"，弹窗模式用"确定"

### 7.3 内容布局

- [ ] 🟡 单区域布局（字段 ≤10）：`Descriptions column bordered size="small"`
- [ ] 🟡 多区域布局（字段 >10）：多个 `Descriptions` + `Divider` 分隔
- [ ] 🟡 `marginTop: 8`（`descriptionsStyle`）
- [ ] 🟡 外层 `Form component={false}` 不渲染 Form DOM

### 7.4 字段渲染规则

- [ ] 🟡 文本：查看直接显示，编辑 `Input`
- [ ] 🟡 枚举：查看 `Tag` 带颜色，编辑 `Select style={{ width: '100%' }}`
- [ ] 🟡 日期：查看文本，编辑 `DatePicker`，提交时 `dayjs.format('YYYY-MM-DD')`
- [ ] 🟡 金额：查看 `formatAmount(v, { showSymbol: false })`，编辑 `InputNumber min={0}`
- [ ] 🟡 长文本：查看文本+暂无占位，编辑 `TextArea rows={2}`

### 7.5 校验规则

- [ ] 🟡 必填 `required: true`，message 格式 `请输入{字段名}` 或 `请选择{字段名}`
- [ ] 🟡 非必填无 rules

### 7.6 表单回填

- [ ] 🔴 使用 `initialValues` 回填（`destroyOnHidden: true` 下 Form 挂载时自动填充）
- [ ] 🟡 日期字段双向转换（`item.date ? dayjs(item.date) : undefined`）
- [ ] 🟡 异步加载场景用 `setFieldsValue`（确保数据加载完成后再 openModal）

### 7.7 footer 规范

- [ ] 🟡 查看模式显示"关闭"按钮
- [ ] 🟡 编辑模式显示"取消"和"确定"按钮
- [ ] 🟡 接收 `confirmLoading` prop

---

## 八、页面模式（FormPage/DetailPage）（05-表单与弹窗.md 第二章）

### 8.1 页面模式核心规范

- [ ] 🔴 **FormPage/DetailPage 不使用 `useListPage`/`useTableHeight`/`useHorizontalScroll`**（这些 Hook 仅列表页用）
- [ ] 🔴 使用独立页面布局（`pageHeaderStyle` + `pageContentStyle` + Card 分组）

### 8.2 页头规范

- [ ] 🟡 页头含返回 + 标题 + 操作按钮区域
- [ ] 🟡 标题字号 18px，字重 700
- [ ] 🟡 2px 分隔线（`2px solid #e8e8e8`）

### 8.3 FormPage 布局

- [ ] 🟡 Card 分组（基本信息 + 明细表等）
- [ ] 🟡 Card 标题使用 `.section-title` 类
- [ ] 🟡 明细表使用 `Form.List` 管理
- [ ] 🟡 添加行用 `Date.now()` 生成临时 ID（格式 `new-{timestamp}`）
- [ ] 🟡 支持单行删除和批量删除

### 8.4 DetailPage 布局

- [ ] 🟡 CSS Grid 布局展示字段
- [ ] 🟡 Card 分组（基本信息 + 明细表等）
- [ ] 🟡 明细表只读展示

---

## 九、流程表单（05-表单与弹窗.md 第三章）

> 仅在模块含审批流程时检查

### 9.1 路由配置

- [ ] ⚪ 发起审批页面 `{module}/process/:mode/:id`
- [ ] ⚪ 查看流程页面 `{module}/process/view/:id`

### 9.2 类型定义

- [ ] ⚪ `ProcessNode`、`ProcessRecord`、`FlowComment` 定义在 `types/index.d.ts`
- [ ] ⚪ `ProcessNodeStatus`、`ProcessNodeType` 类型定义

### 9.3 流程组件

- [ ] ⚪ `ProcessDiagram`、`OperationLog`、`FlowComments`、`SignatureOpinion` 放置在 `{ModuleName}/components/`
- [ ] ⚪ 流程图卡片式水平布局，节点状态决定标题栏颜色
- [ ] ⚪ 节点过多支持横向滚动

### 9.4 流程 API

- [ ] ⚪ `fetchProcessData`、`submitProcess`、`approveProcess`、`rejectProcess`、`withdrawProcess`
- [ ] ⚪ 原型阶段通过 `@/mock/processMock` 提供

---

## 十、路由规范（03-前端规范.md 第一章）

### 10.1 路由懒加载

- [ ] 🔴 所有页面组件使用 `lazy` 懒加载
- [ ] 🟡 Layout 组件使用 `<React.Suspense>` 包裹 `<Outlet />`
- [ ] 🟡 fallback 使用 `<Spin />` 或 `<div>加载中...</div>`

### 10.2 路由路径命名

- [ ] 🔴 路由路径 kebab-case（`/org/organization` 而非 `/org/Organization`）
- [ ] 🔴 业务路由嵌套在 Layout 下并使用 `ProtectedRoute` 包裹
- [ ] 🔴 路由路径与菜单项 `key` 完全一致
- [ ] 🟡 业务路由嵌套不超过 2 级
- [ ] 🟡 未匹配路由使用 `<Navigate to="/" replace />`

### 10.3 页面模式路由

- [ ] 🔴 列表页 `{module}`
- [ ] 🔴 新建页 `{module}/create`
- [ ] 🔴 编辑页 `{module}/edit/:id`
- [ ] 🔴 详情页 `{module}/detail/:id`

### 10.4 混合模式路由

- [ ] 🔴 列表页 `{module}`
- [ ] 🔴 详情页 `{module}/detail/:id`（无 create/edit 路由）

### 10.5 菜单高亮

- [ ] 🟡 页面模式子路由通过前缀匹配实现父级菜单高亮
- [ ] 🟡 `getMenuSelectedKey` 辅助函数实现

### 10.6 F5 刷新

- [ ] 🟡 App.tsx 检测 `performance.getEntriesByType('navigation')` 的 `reload` 事件
- [ ] 🟡 非根路径时 `window.location.replace('/')` 重定向首页

---

## 十一、功能模块规范（06-功能模块.md）

### 11.1 文件上传

- [ ] ⚪ 原型阶段 `beforeUpload={() => false}` 阻止自动上传
- [ ] ⚪ 使用受控模式 `fileList` 配合 `Form.Item`
- [ ] ⚪ 文件大小校验（10MB 限制）
- [ ] ⚪ 查看模式不显示上传按钮

### 11.2 导入

- [ ] ⚪ 提供模板下载按钮
- [ ] ⚪ 文件格式限制 `.xlsx`、`.xls`
- [ ] ⚪ 上传后数据预览
- [ ] ⚪ 导入结果反馈（成功/失败条数）

### 11.3 导出

- [ ] ⚪ 导出当前筛选结果（`filteredData`，非全量）
- [ ] ⚪ 文件命名 `{模块名}_{日期}.xlsx`

---

## 十二、特殊页面（06-功能模块.md 第一章）

> 仅适用时检查

### 12.1 Dashboard 首页

- [ ] ⚪ 使用 `Card` 组合布局
- [ ] ⚪ 不使用 `useTableHeight`、`useListPage`、`ListFilter`
- [ ] ⚪ 样式用 CSS Modules + 内联（仅动态值）

### 12.2 登录页

- [ ] ⚪ `PublicRoute` 包裹
- [ ] ⚪ 全屏居中布局，CSS Modules `.loginBg`
- [ ] ⚪ 通过 `authStore.login()` 完成登录

### 12.3 个人中心

- [ ] ⚪ `Card` + `Descriptions` 展示用户信息
- [ ] ⚪ 编辑模式 `form.setFieldsValue()` 回填
- [ ] ⚪ `authStore.updateProfile()` 更新
- [ ] ⚪ `storage` 抽象层（`src/utils/storage.ts`）隔离 localStorage

### 12.4 Layout 组件

- [ ] ⚪ Sider + Header + Content 布局
- [ ] ⚪ 侧边栏 CSS Modules（`components/layout/styles.module.css`）
- [ ] ⚪ `<Outlet />` 包裹 `<React.Suspense>`
- [ ] ⚪ 菜单 key 与 App.tsx 路由路径一致
- [ ] ⚪ F5 刷新逻辑

---

## 十三、开发流程规范（01-开发流程.md）

### 13.1 技术栈

- [ ] 🟡 React 19 + 函数式组件 + Hooks（禁止 class）
- [ ] 🟡 TypeScript 6.0
- [ ] 🟡 Vite 8 + 端口 2001
- [ ] 🟡 Zustand 5 全局状态管理

### 13.2 项目配置

- [ ] 🟡 Vite alias `@/` 指向 `src/`
- [ ] 🟡 TypeScript `verbatimModuleSyntax: true`（强制 `import type`）
- [ ] 🟡 TypeScript `noUnusedLocals: true`、`noUnusedParameters: true`
- [ ] 🟡 TypeScript `noFallthroughCasesInSwitch: true`
- [ ] 🟡 TypeScript `erasableSyntaxOnly: true`
- [ ] 🟡 ESLint Flat Config 模式

### 13.3 环境配置

- [ ] 🟡 环境变量 `VITE_` 前缀
- [ ] 🟡 `vite-env.d.ts` 声明环境变量类型
- [ ] 🟡 `.env.local` 在 `.gitignore`

### 13.4 注释规范

- [ ] 🟡 使用中文注释
- [ ] 🟡 复杂逻辑（>5 行或含多层嵌套）添加注释
- [ ] 🟡 注释解释"为什么"，不重复代码行为

---

## 十四、需求符合性（对照 PRD）

> 每个模块审核时必查

- [ ] 🔴 PRD 中列出的字段全部体现在表格列/表单/详情中
- [ ] 🔴 PRD 中定义的状态流转已实现
- [ ] 🔴 PRD 中要求的操作按钮（新建/编辑/删除/审批等）齐全
- [ ] 🔴 PRD 中要求的筛选条件齐全
- [ ] 🔴 PRD 中要求的明细表（如有）已实现可编辑表格
- [ ] 🔴 交互模式（弹窗/页面/混合）与 PRD 字段数量、复杂度匹配
- [ ] 🟡 PRD 中要求的关联数据/操作日志/审批流程已实现

---

## 审核流程建议

### 14.1 新增模块审核流程

1. 读取本清单 + `.trae/rules/00-总览.md` 第三章（双重保险）
2. 读取 `docs/{对应PRD}.md`
3. 读取目标模块 `pages/{ModuleName}/` 下所有文件
4. 优先执行 Grep 命令做机械检测
5. Grep 无法覆盖的读代码判断
6. 输出报告到 `docs/_reviews/{模块名}/reviews/{日期}-v1.md`

### 14.2 整体体检流程

1. 先做结构层扫描（第一、二、十章）—— 用 Grep + 目录扫描，30 分钟覆盖全系统
2. 挑问题多的 3-5 个模块做深入审核（全 295 项）
3. 修复 + 复审闭环

### 14.3 定期合规检查

每周或合并前执行一次完整检查，重点关注新增模块和高频修改模块。

---

## 维护说明

- **规则同步**：`.trae/rules/` 下规则文件更新时，本清单需对齐
- **版本管理**：建议在文件名或顶部标注版本号和日期
- **严重程度调整**：根据项目阶段调整 🔴🟡⚪ 标记（如初版可放宽 🟡，正式版收紧）

---

## 统计

| 类别 | 检查项数 |
|---|---|
| 一、代码规范 | 39 |
| 二、项目结构 | 19 |
| 三、列表页规范 | 78 |
| 四、状态管理 | 20 |
| 五、API 层 | 14 |
| 六、样式规范 | 13 |
| 七、弹窗规范 | 24 |
| 八、页面模式 | 13 |
| 九、流程表单 | 9 |
| 十、路由规范 | 18 |
| 十一、功能模块 | 10 |
| 十二、特殊页面 | 15 |
| 十三、开发流程 | 16 |
| 十四、需求符合性 | 7 |
| **合计** | **295** |

> 数据已用脚本逐条核对（`grep -c "^- \[ \]"`），合计 295 与各类别分项加总一致。

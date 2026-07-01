/**
 * 合同管理 API
 * 功能：合同的增删改查、范本管理、正文编辑、状态流转
 * 规范：函数签名统一，原型阶段使用 Mock 实现
 */
import type { ApiResponse, Contract, ContractTemplate, ContractFilter } from '../types';

// 模拟延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 生成合同编号：HT + 年月 + 4位序号
const generateContractNo = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const seq = String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0');
  return `HT${year}${month}${seq}`;
};

// Mock 数据：合同列表（30条，覆盖各种状态）
const mockContracts: Contract[] = [
  // ========== 起草中状态（5条）==========
  {
    id: '1',
    contractNo: 'HT2026060001',
    contractName: '办公设备采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '采购部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '2', unitName: '深圳科技有限公司', contactPerson: '王五', contactPhone: '13900139000' },
    ],
    amount: { priceType: 'total' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: `<div style="text-align: center; font-family: 'SimSun', serif;">
      <div style="color: #c00000; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin-bottom: 8px;">采 贩 合 同</div>
      <div style="border-bottom: 3px double #c00000; margin: 16px auto; width: 80%;"></div>
      <div style="font-size: 14px; margin-bottom: 24px;">合同编号：HT2026060001</div>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第一章 总则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第一条 为规范办公设备采购行为，明确双方权利义务，依据《中华人民共和国民法典》及相关法律法规，甲乙双方本着平等自愿、诚实信用的原则，经友好协商，就办公设备采购事宜达成如下协议。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二条 本合同适用于甲方向乙方采购电脑、打印机、复印机、投影仪、扫描仪、碎纸机、传真机等办公设备及相关配件、耗材的交易行为。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三条 双方在履行本合同过程中，应遵守国家法律法规，遵循商业道德，维护市场秩序，保护消费者合法权益。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第二章 合同标的</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第四条 采购标的明细如下：</p>
      <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
        <tr style="background: #f5f5f5;"><th style="border: 1px solid #ddd; padding: 8px;">序号</th><th style="border: 1px solid #ddd; padding: 8px;">设备名称</th><th style="border: 1px solid #ddd; padding: 8px;">规格型号</th><th style="border: 1px solid #ddd; padding: 8px;">数量</th><th style="border: 1px solid #ddd; padding: 8px;">单价（元）</th><th style="border: 1px solid #ddd; padding: 8px;">金额（元）</th></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ddd; padding: 8px;">台式电脑</td><td style="border: 1px solid #ddd; padding: 8px;">联想ThinkCentre M920t</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">50</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">5,800</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">290,000</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px;">笔记本电脑</td><td style="border: 1px solid #ddd; padding: 8px;">联想ThinkPad X13</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">30</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">7,500</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">225,000</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">3</td><td style="border: 1px solid #ddd; padding: 8px;">激光打印机</td><td style="border: 1px solid #ddd; padding: 8px;">惠普LaserJet Pro M404dn</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">20</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">3,200</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">64,000</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">4</td><td style="border: 1px solid #ddd; padding: 8px;">复印机</td><td style="border: 1px solid #ddd; padding: 8px;">佳能imageRUNNER 2625</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">5</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">18,000</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">90,000</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">5</td><td style="border: 1px solid #ddd; padding: 8px;">投影仪</td><td style="border: 1px solid #ddd; padding: 8px;">爱普生CB-X51</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">10</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">4,500</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">45,000</td></tr>
        <tr style="background: #f5f5f5;"><td style="border: 1px solid #ddd; padding: 8px; text-align: center;" colspan="4">合计</td><td style="border: 1px solid #ddd; padding: 8px;"></td><td style="border: 1px solid #ddd; padding: 8px; text-align: right; font-weight: bold;">614,000</td></tr>
      </table>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第五条 乙方应保证所提供设备为全新正品，符合国家质量标准，具有完整的产品合格证、保修卡及相关技术资料。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第六条 设备规格、型号如有变更，需经甲方书面确认后方可执行，否则乙方应承担相应违约责任。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第三章 交货与验收</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第七条 乙方应在合同签订后15个工作日内将全部设备送达甲方指定地点：深圳市南山区科技园南区A栋18楼。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第八条 甲方应在收到设备后3个工作日内组织验收，验收内容包括：设备数量核对、外观检查、功能测试、配件耗材核对等。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第九条 验收合格后，甲方应签署验收确认书；验收不合格的，乙方应在5个工作日内更换或修复，直至验收合格。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十条 设备运输、装卸过程中发生的损坏、丢失，由乙方承担全部责任和费用。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第四章 付款方式</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十一条 合同总金额为人民币陆拾壹万肆仟元整（¥614,000.00），含税价，税率13%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十二条 付款方式采用分期付款：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）合同签订后5个工作日内，甲方支付合同总额的30%作为预付款，即人民币壹拾捌万肆仟贰佰元整（¥184,200.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）设备全部送达并验收合格后5个工作日内，甲方支付合同总额的60%，即人民币叁拾陆万捌仟肆佰元整（¥368,400.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）保修期满一年后5个工作日内，甲方支付合同总额的10%作为尾款，即人民币陆万壹仟肆佰元整（¥61,400.00）。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十三条 乙方应在收到每笔款项后3个工作日内开具相应金额的增值税专用发票。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第五章 保修与服务</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十四条 乙方对所提供设备提供三年免费保修服务，保修期自验收合格之日起计算。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十五条 保修期内，设备出现非人为损坏的故障，乙方应在接到甲方通知后24小时内响应，48小时内完成维修或更换。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十六条 乙方应提供设备操作培训服务，培训内容包括设备安装、操作使用、日常维护、故障排除等，培训时间不少于4小时。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十七条 保修期满后，乙方应继续提供有偿维修服务，维修费用按市场公允价格收取。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第六章 违约责任</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十八条 乙方逾期交货的，每逾期一日，应向甲方支付合同总额0.5%的违约金；逾期超过15日的，甲方有权解除合同，乙方应退还已收款项并支付合同总额10%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十九条 甲方逾期付款的，每逾期一日，应向乙方支付应付金额0.5%的违约金；逾期超过30日的，乙方有权暂停后续服务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十条 设备质量不符合约定的，乙方应负责更换或修复，由此产生的费用由乙方承担；无法修复或更换的，乙方应退还相应款项并赔偿甲方损失。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第七章 争议解决</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十一条 双方在履行本合同过程中发生争议的，应首先通过友好协商解决；协商不成的，任何一方均可向合同签订地有管辖权的人民法院提起诉讼。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十二条 合同签订地为深圳市南山区。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第八章 附则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十三条 本合同自双方签字盖章之日起生效，有效期三年。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十四条 本合同一式四份，甲方两份，乙方两份，具有同等法律效力。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十五条 本合同未尽事宜，双方可另行签订补充协议，补充协议与本合同具有同等法律效力。</p>
      
      <div style="margin-top: 48px; display: flex; justify-content: space-between;">
        <div style="width: 45%;">
          <p style="text-align: left;">甲方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
        <div style="width: 45%;">
          <p style="text-align: left;">乙方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
      </div>
    </div>`,
    contentWordCount: 2580,
    attachments: [],
    status: 'drafting',
    createdBy: '张三',
    createdAt: '2026-06-01 09:00:00',
    updatedAt: '2026-06-01 10:30:00',
  },
  {
    id: '2',
    contractNo: 'HT2026060002',
    contractName: '软件开发服务合同',
    contractType: '服务合同',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '技术部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '2', unitName: '广州创新科技有限公司', contactPerson: '赵六', contactPhone: '13700137000' },
      { id: '2', role: 'partyB', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
    ],
    amount: { priceType: 'total' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: `<div style="text-align: center; font-family: 'SimSun', serif;">
      <div style="color: #c00000; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin-bottom: 8px;">软件开发服务合同</div>
      <div style="border-bottom: 3px double #c00000; margin: 16px auto; width: 80%;"></div>
      <div style="font-size: 14px; margin-bottom: 24px;">合同编号：HT2026060002</div>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第一章 总则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第一条 为明确软件开发服务项目中甲乙双方的权利义务，依据《中华人民共和国民法典》及相关法律法规，双方本着平等互利、诚实信用的原则，经友好协商，就企业管理系统软件开发事宜达成如下协议。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二条 本合同所称"软件开发服务"，是指乙方根据甲方需求，进行软件系统的设计、开发、测试、部署、培训及后续维护等全过程服务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三条 双方确认，本合同项下开发的软件系统著作权归甲方所有，乙方享有署名权。未经甲方书面同意，乙方不得将本软件系统用于其他商业用途或向第三方转让、许可使用。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第二章 项目内容与范围</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第四条 项目名称：企业综合管理系统（Enterprise Management System，简称EMS）。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第五条 项目开发范围包括以下功能模块：</p>
      <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
        <tr style="background: #f5f5f5;"><th style="border: 1px solid #ddd; padding: 8px;">序号</th><th style="border: 1px solid #ddd; padding: 8px;">模块名称</th><th style="border: 1px solid #ddd; padding: 8px;">功能描述</th><th style="border: 1px solid #ddd; padding: 8px;">开发周期</th></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ddd; padding: 8px;">人事管理模块</td><td style="border: 1px solid #ddd; padding: 8px;">员工档案、考勤管理、薪酬计算、绩效考核</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">45天</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px;">财务管理模块</td><td style="border: 1px solid #ddd; padding: 8px;">账务处理、报表生成、预算管理、费用报销</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">50天</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">3</td><td style="border: 1px solid #ddd; padding: 8px;">项目管理模块</td><td style="border: 1px solid #ddd; padding: 8px;">项目立项、进度跟踪、资源分配、风险管控</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">40天</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">4</td><td style="border: 1px solid #ddd; padding: 8px;">采购管理模块</td><td style="border: 1px solid #ddd; padding: 8px;">供应商管理、采购申请、订单跟踪、入库验收</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">35天</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">5</td><td style="border: 1px solid #ddd; padding: 8px;">销售管理模块</td><td style="border: 1px solid #ddd; padding: 8px;">客户管理、销售订单、合同跟踪、业绩统计</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">35天</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">6</td><td style="border: 1px solid #ddd; padding: 8px;">库存管理模块</td><td style="border: 1px solid #ddd; padding: 8px;">库存盘点、出入库管理、库存预警、成本核算</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">30天</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">7</td><td style="border: 1px solid #ddd; padding: 8px;">报表分析模块</td><td style="border: 1px solid #ddd; padding: 8px;">数据可视化、自定义报表、决策分析、数据导出</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">25天</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">8</td><td style="border: 1px solid #ddd; padding: 8px;">系统管理模块</td><td style="border: 1px solid #ddd; padding: 8px;">用户权限、角色管理、系统配置、日志审计</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">20天</td></tr>
      </table>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第六条 技术架构要求：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）前端技术：采用React框架，支持响应式布局，兼容主流浏览器（Chrome、Firefox、Edge、Safari）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）后端技术：采用Java Spring Boot框架，提供RESTful API接口；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）数据库：采用MySQL 8.0，支持高并发访问，数据定期备份；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）部署方式：支持私有化部署和云部署两种方案，具体部署方式由甲方选择。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第七条 性能指标要求：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）系统响应时间：页面加载时间不超过3秒，数据查询响应时间不超过1秒；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）并发支持：系统支持500用户同时在线操作；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）数据安全：支持数据加密存储、操作日志记录、异常访问告警。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第三章 项目进度与交付</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第八条 项目总周期为180天（约6个月），自合同签订之日起计算。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第九条 项目分阶段交付计划：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）第一阶段（第1-30天）：完成需求调研、系统设计、原型开发，提交《系统需求规格说明书》和《系统设计文档》；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）第二阶段（第31-90天）：完成人事管理、财务管理、项目管理三个核心模块的开发和测试；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）第三阶段（第91-150天）：完成采购管理、销售管理、库存管理、报表分析模块的开发和测试；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）第四阶段（第151-180天）：完成系统集成测试、用户培训、系统部署上线。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十条 乙方应在每个阶段完成后5个工作日内向甲方提交阶段成果报告，甲方应在收到报告后5个工作日内进行验收确认。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十一条 交付物包括：可运行的软件系统、源代码、数据库脚本、技术文档（需求规格说明书、设计文档、测试报告、用户手册、运维手册）。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第四章 费用与支付</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十二条 项目总费用为人民币贰佰万元整（¥2,000,000.00），含税价，税率6%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十三条 费用构成：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）软件开发费用：¥1,500,000.00；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）系统部署费用：¥200,000.00；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）培训费用：¥100,000.00；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）一年维护费用：¥200,000.00。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十四条 付款方式采用分期付款：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）合同签订后10个工作日内，甲方支付项目总费用的20%作为启动费用，即人民币肆拾万元整（¥400,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）第一阶段验收合格后10个工作日内，甲方支付项目总费用的15%，即人民币叁拾万元整（¥300,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）第二阶段验收合格后10个工作日内，甲方支付项目总费用的25%，即人民币伍拾万元整（¥500,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）第三阶段验收合格后10个工作日内，甲方支付项目总费用的20%，即人民币肆拾万元整（¥400,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（五）系统上线验收合格后10个工作日内，甲方支付项目总费用的20%，即人民币肆拾万元整（¥400,000.00）。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十五条 乙方应在收到每笔款项后5个工作日内开具相应金额的增值税专用发票。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第五章 双方权利与义务</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十六条 甲方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）及时提供项目需求资料、业务流程说明、数据样本等相关信息；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）指定专人负责项目对接，配合乙方进行需求调研、系统测试等工作；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）按时支付项目费用；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对乙方提供的软件系统、技术文档等资料负有保密义务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十七条 乙方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）按照合同约定的时间、质量标准完成软件开发工作；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）配备具有相应资质和经验的技术人员参与项目开发；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）及时向甲方报告项目进展情况，接受甲方监督检查；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对甲方提供的业务资料、数据信息负有保密义务。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第六章 售后服务与维护</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十八条 乙方自系统上线之日起提供一年免费维护服务，维护内容包括：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）系统Bug修复：乙方应在接到甲方故障报告后4小时内响应，24小时内提供解决方案；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）系统优化：根据甲方使用反馈，对系统性能、用户体验进行持续优化；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）数据备份：每周进行一次全量数据备份，每日进行增量备份；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）安全更新：及时修复系统安全漏洞，升级安全组件。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十九条 一年免费维护期满后，甲方如需继续维护服务，双方可另行签订维护服务合同，维护费用按年度收取，标准为项目总费用的10%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十条 乙方应提供不少于3次的现场培训服务，每次培训时间不少于4小时，培训对象为甲方系统管理员和业务操作人员。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第七章 违约责任</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十一条 乙方逾期交付的，每逾期一日，应向甲方支付项目总费用0.3%的违约金；逾期超过30日的，甲方有权解除合同，乙方应退还已收款项并支付项目总费用10%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十二条 系统质量不符合合同约定的，乙方应负责修复或重新开发，由此产生的费用由乙方承担；无法修复的，乙方应退还相应款项并赔偿甲方损失。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十三条 甲方逾期付款的，每逾期一日，应向乙方支付应付金额0.3%的违约金；逾期超过60日的，乙方有权暂停开发工作。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十四条 任何一方违反保密义务的，应向守约方支付项目总费用20%的违约金，并赔偿由此造成的全部损失。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第八章 争议解决与附则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十五条 双方在履行本合同过程中发生争议的，应首先通过友好协商解决；协商不成的，任何一方均可向合同签订地有管辖权的人民法院提起诉讼。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十六条 合同签订地为广州市天河区。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十七条 本合同自双方签字盖章之日起生效。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十八条 本合同一式四份，甲方两份，乙方两份，具有同等法律效力。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十九条 本合同未尽事宜，双方可另行签订补充协议，补充协议与本合同具有同等法律效力。</p>
      
      <div style="margin-top: 48px; display: flex; justify-content: space-between;">
        <div style="width: 45%;">
          <p style="text-align: left;">甲方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
        <div style="width: 45%;">
          <p style="text-align: left;">乙方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
      </div>
    </div>`,
    contentWordCount: 3120,
    attachments: [],
    status: 'drafting',
    createdBy: '李四',
    createdAt: '2026-06-01 11:00:00',
    updatedAt: '2026-06-01 14:00:00',
  },
  {
    id: '3',
    contractNo: 'HT2026060003',
    contractName: '办公场地租赁合同',
    contractType: '租赁合同',
    paymentType: 'payment',
    priceType: 'unit',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '行政部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '3', unitName: '深圳物业管理有限公司', contactPerson: '钱七', contactPhone: '13600136000' },
    ],
    amount: { priceType: 'unit' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '',
    contentWordCount: 0,
    attachments: [],
    status: 'drafting',
    createdBy: '张三',
    createdAt: '2026-06-01 15:00:00',
    updatedAt: '2026-06-01 15:00:00',
  },
  {
    id: '4',
    contractNo: 'HT2026060004',
    contractName: '咨询服务框架合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'rate',
    isFramework: true,
    isSupplementary: false,
    handler: '王五',
    department: '财务部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '王五', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '4', unitName: '北京咨询顾问有限公司', contactPerson: '孙八', contactPhone: '13500135000' },
    ],
    amount: { priceType: 'rate' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>咨询服务框架协议</p><p>本协议为框架协议，具体项目另行签订补充协议。</p>',
    contentWordCount: 350,
    attachments: [],
    status: 'drafting',
    createdBy: '王五',
    createdAt: '2026-06-01 16:00:00',
    updatedAt: '2026-06-01 16:30:00',
  },
  {
    id: '5',
    contractNo: 'HT2026060005',
    contractName: 'IT设备维护合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '赵六',
    department: '信息部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '赵六', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '5', unitName: '上海IT服务商', contactPerson: '周九', contactPhone: '13400134000' },
    ],
    amount: { priceType: 'total' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '',
    contentWordCount: 0,
    attachments: [],
    status: 'drafting',
    createdBy: '赵六',
    createdAt: '2026-06-01 17:00:00',
    updatedAt: '2026-06-01 17:00:00',
  },

  // ========== 待发起状态（3条）==========
  {
    id: '6',
    contractNo: 'HT2026060006',
    contractName: '原材料采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '采购部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '6', unitName: '东莞原材料供应商', contactPerson: '吴十', contactPhone: '13300133000' },
    ],
    amount: { priceType: 'total' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>原材料采购合同正文</p><p>第一条 采购标的：钢材、铝材、塑料原料等。</p><p>第二条 质量要求：符合国家标准GB/T 1234-2020。</p><p>第三条 交货期限：合同签订后30日内。</p>',
    contentWordCount: 1800,
    attachments: [],
    status: 'pending_approval',
    createdBy: '张三',
    createdAt: '2026-05-30 09:00:00',
    updatedAt: '2026-05-30 15:00:00',
  },
  {
    id: '7',
    contractNo: 'HT2026060007',
    contractName: '物流运输服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'unit',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '物流部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '7', unitName: '顺达物流运输公司', contactPerson: '郑一', contactPhone: '13200132000' },
    ],
    amount: { priceType: 'unit' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>物流运输服务协议</p><p>服务范围：全国范围内货物运输。</p><p>计费方式：按重量和距离计费。</p>',
    contentWordCount: 920,
    attachments: [],
    status: 'pending_approval',
    createdBy: '李四',
    createdAt: '2026-05-29 10:00:00',
    updatedAt: '2026-05-29 16:00:00',
  },
  {
    id: '8',
    contractNo: 'HT2026060008',
    contractName: '广告宣传服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '王五',
    department: '市场部',
    signDate: '',
    effectDate: '',
    startDate: '',
    endDate: '',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '王五', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '8', unitName: '广州广告公司', contactPerson: '冯二', contactPhone: '13100131000' },
    ],
    amount: { priceType: 'total' },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>广告宣传服务合同</p><p>服务内容：品牌推广、线上营销、线下活动策划。</p>',
    contentWordCount: 650,
    attachments: [],
    status: 'pending_approval',
    createdBy: '王五',
    createdAt: '2026-05-28 11:00:00',
    updatedAt: '2026-05-28 17:00:00',
  },

  // ========== 草稿状态（4条）==========
  {
    id: '9',
    contractNo: 'HT2026060009',
    contractName: '办公用品采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '采购部',
    signDate: '2026-05-20',
    effectDate: '2026-05-25',
    startDate: '2026-05-25',
    endDate: '2026-06-25',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '9', unitName: '深圳办公用品供应商', contactPerson: '卫五', contactPhone: '12800128000' },
    ],
    amount: { priceType: 'total', signAmount: 85000, isTaxIncluded: true, taxRate: 13 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>办公用品采购合同</p><p>采购清单：办公桌椅、文件柜、文具用品等。</p>',
    contentWordCount: 560,
    attachments: [],
    status: 'draft',
    createdBy: '李四',
    createdAt: '2026-05-20 09:00:00',
    updatedAt: '2026-05-20 16:00:00',
  },
  {
    id: '10',
    contractNo: 'HT2026060010',
    contractName: '保洁服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '王五',
    department: '行政部',
    signDate: '2026-05-18',
    effectDate: '2026-06-01',
    startDate: '2026-06-01',
    endDate: '2027-05-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '王五', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '10', unitName: '深圳保洁服务公司', contactPerson: '蒋六', contactPhone: '12700127000' },
    ],
    amount: { priceType: 'total', signAmount: 240000, isTaxIncluded: true, taxRate: 6 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>保洁服务合同正文</p><p>服务范围：办公区域日常保洁、垃圾清运、消毒杀菌。</p>',
    contentWordCount: 890,
    attachments: [],
    status: 'draft',
    createdBy: '王五',
    createdAt: '2026-05-18 10:00:00',
    updatedAt: '2026-05-18 17:00:00',
  },
  {
    id: '11',
    contractNo: 'HT2026060011',
    contractName: '安保服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '赵六',
    department: '行政部',
    signDate: '2026-05-15',
    effectDate: '2026-06-01',
    startDate: '2026-06-01',
    endDate: '2027-05-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '赵六', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '11', unitName: '深圳安保服务公司', contactPerson: '沈七', contactPhone: '12600126000' },
    ],
    amount: { priceType: 'total', signAmount: 360000, isTaxIncluded: true, taxRate: 6 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>安保服务合同正文</p><p>服务内容：门禁管理、巡逻检查、监控系统维护。</p>',
    contentWordCount: 1100,
    attachments: [],
    status: 'draft',
    createdBy: '赵六',
    createdAt: '2026-05-15 11:00:00',
    updatedAt: '2026-05-15 18:00:00',
  },
  {
    id: '12',
    contractNo: 'HT2026060012',
    contractName: '员工劳动合同',
    contractType: '劳动合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '人力资源部',
    signDate: '2026-05-12',
    effectDate: '2026-06-01',
    startDate: '2026-06-01',
    endDate: '2029-05-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '12', unitName: '新入职员工', contactPerson: '何八', contactPhone: '12500125000' },
    ],
    amount: { priceType: 'total', signAmount: 450000, isTaxIncluded: true, taxRate: 0 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>劳动合同正文</p><p>工作岗位：软件工程师</p><p>工作地点：深圳</p><p>薪资待遇：月薪15000元</p>',
    contentWordCount: 1350,
    attachments: [],
    status: 'draft',
    createdBy: '张三',
    createdAt: '2026-05-12 09:00:00',
    updatedAt: '2026-05-12 15:00:00',
  },

  // ========== 审批中状态（6条）==========
  {
    id: '13',
    contractNo: 'HT2026060013',
    contractName: '服务器采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '信息部',
    signDate: '2026-05-10',
    effectDate: '2026-05-15',
    startDate: '2026-05-15',
    endDate: '2026-12-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '13', unitName: '戴尔服务器供应商', contactPerson: '韩八', contactPhone: '12500125000' },
    ],
    amount: { priceType: 'total', signAmount: 520000, isTaxIncluded: true, taxRate: 13 },
    deposit: { required: true, amount: 52000, paymentMethod: 'cash', deadline: '2026-05-20' },
    contentMode: 'online',
    contentText: `<div style="text-align: center; font-family: 'SimSun', serif;">
      <div style="color: #c00000; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin-bottom: 8px;">服务器采购合同</div>
      <div style="border-bottom: 3px double #c00000; margin: 16px auto; width: 80%;"></div>
      <div style="font-size: 14px; margin-bottom: 24px;">合同编号：HT2026060016</div>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第一章 总则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第一条 为规范服务器设备采购行为，明确双方权利义务，依据《中华人民共和国民法典》及相关法律法规，甲乙双方本着平等自愿、诚实信用的原则，经友好协商，就服务器采购事宜达成如下协议。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二条 本合同适用于甲方向乙方采购服务器设备及相关配件的交易行为，包括但不限于机架式服务器、刀片服务器、存储服务器等。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三条 双方在履行本合同过程中，应遵守国家法律法规，遵循商业道德，维护市场秩序，保护消费者合法权益。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第二章 合同标的</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第四条 采购标的明细如下：</p>
      <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
        <tr style="background: #f5f5f5;"><th style="border: 1px solid #ddd; padding: 8px;">序号</th><th style="border: 1px solid #ddd; padding: 8px;">设备名称</th><th style="border: 1px solid #ddd; padding: 8px;">规格型号</th><th style="border: 1px solid #ddd; padding: 8px;">数量</th><th style="border: 1px solid #ddd; padding: 8px;">单价（元）</th><th style="border: 1px solid #ddd; padding: 8px;">金额（元）</th></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ddd; padding: 8px;">机架式服务器</td><td style="border: 1px solid #ddd; padding: 8px;">Dell PowerEdge R750</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">10</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">42,000</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">420,000</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px;">存储扩展柜</td><td style="border: 1px solid #ddd; padding: 8px;">Dell PowerVault ME5024</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">35,000</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">70,000</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">3</td><td style="border: 1px solid #ddd; padding: 8px;">UPS电源</td><td style="border: 1px solid #ddd; padding: 8px;">山特C3K 3KVA</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">15,000</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">30,000</td></tr>
        <tr style="background: #f5f5f5;"><td style="border: 1px solid #ddd; padding: 8px; text-align: center;" colspan="4">合计</td><td style="border: 1px solid #ddd; padding: 8px;"></td><td style="border: 1px solid #ddd; padding: 8px; text-align: right; font-weight: bold;">520,000</td></tr>
      </table>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第五条 服务器配置要求：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）处理器：Intel Xeon Gold 6348 28核 2.6GHz，每台服务器配置2颗；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）内存：DDR5 ECC 128GB（8×16GB），可扩展至512GB；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）存储：4TB NVMe SSD × 4，支持RAID 0/1/5/6/10；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）网络：双口10GbE网卡 + 四口1GbE网卡；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（五）电源：冗余电源800W，支持热插拔。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第六条 乙方应保证所提供设备为全新正品，符合国家质量标准，具有完整的产品合格证、保修卡及相关技术资料。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第三章 交货与验收</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第七条 乙方应在合同签订后10个工作日内将全部设备送达甲方指定地点：深圳市南山区科技园南区A栋18楼机房。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第八条 甲方应在收到设备后3个工作日内组织验收，验收内容包括：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）设备数量核对：核对设备型号、数量与合同约定是否一致；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）外观检查：检查设备外观是否有损坏、变形、划痕等；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）功能测试：开机测试服务器各项功能是否正常；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）配置核对：核对硬件配置是否符合合同约定。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第九条 验收合格后，甲方应签署验收确认书；验收不合格的，乙方应在5个工作日内更换或修复，直至验收合格。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十条 设备运输、装卸过程中发生的损坏、丢失，由乙方承担全部责任和费用。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第四章 付款方式</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十一条 合同总金额为人民币伍拾贰万元整（¥520,000.00），含税价，税率13%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十二条 付款方式采用分期付款：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）合同签订后5个工作日内，甲方支付合同总额的30%作为预付款，即人民币壹拾伍万陆仟元整（¥156,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）设备全部送达并验收合格后5个工作日内，甲方支付合同总额的60%，即人民币叁拾壹万贰仟元整（¥312,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）保修期满一年后5个工作日内，甲方支付合同总额的10%作为尾款，即人民币伍万贰仟元整（¥52,000.00）。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十三条 乙方应在收到每笔款项后3个工作日内开具相应金额的增值税专用发票。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第五章 保修与服务</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十四条 乙方对所提供设备提供三年免费保修服务，保修期自验收合格之日起计算。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十五条 保修期内，设备出现非人为损坏的故障，乙方应在接到甲方通知后4小时内响应，24小时内提供解决方案。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十六条 乙方应提供设备安装调试服务，包括：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）服务器上架安装、电源连接、网络配置；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）操作系统安装（CentOS 7.9或Windows Server 2022）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）RAID配置、存储划分、网络调试；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）基础性能测试、压力测试。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十七条 乙方应提供不少于2次的现场培训服务，培训对象为甲方系统管理员，培训内容包括服务器日常维护、故障诊断、性能优化等。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第六章 违约责任</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十八条 乙方逾期交货的，每逾期一日，应向甲方支付合同总额0.5%的违约金；逾期超过15日的，甲方有权解除合同。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十九条 甲方逾期付款的，每逾期一日，应向乙方支付应付金额0.5%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十条 设备质量不符合约定的，乙方应负责更换或修复，由此产生的费用由乙方承担。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第七章 争议解决</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十一条 双方在履行本合同过程中发生争议的，应首先通过友好协商解决；协商不成的，任何一方均可向合同签订地有管辖权的人民法院提起诉讼。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十二条 合同签订地为深圳市南山区。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第八章 附则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十三条 本合同自双方签字盖章之日起生效，有效期三年。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十四条 本合同一式四份，甲方两份，乙方两份，具有同等法律效力。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十五条 本合同未尽事宜，双方可另行签订补充协议。</p>
      
      <div style="margin-top: 48px; display: flex; justify-content: space-between;">
        <div style="width: 45%;">
          <p style="text-align: left;">甲方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
        <div style="width: 45%;">
          <p style="text-align: left;">乙方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
      </div>
    </div>`,
    contentWordCount: 3150,
    attachments: [],
    status: 'pending',
    createdBy: '张三',
    createdAt: '2026-05-10 09:00:00',
    updatedAt: '2026-05-10 15:00:00',
  },
  {
    id: '14',
    contractNo: 'HT2026060014',
    contractName: '网络建设合同',
    contractType: '工程合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '信息部',
    signDate: '2026-05-08',
    effectDate: '2026-05-10',
    startDate: '2026-05-10',
    endDate: '2026-08-10',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '14', unitName: '华为网络工程公司', contactPerson: '杨九', contactPhone: '12400124000' },
    ],
    amount: { priceType: 'total', signAmount: 850000, isTaxIncluded: true, taxRate: 9 },
    deposit: { required: true, amount: 85000, paymentMethod: 'guarantee', deadline: '2026-05-15' },
    contentMode: 'online',
    contentText: `<div style="text-align: center; font-family: 'SimSun', serif;">
      <div style="color: #c00000; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin-bottom: 8px;">网络建设工程合同</div>
      <div style="border-bottom: 3px double #c00000; margin: 16px auto; width: 80%;"></div>
      <div style="font-size: 14px; margin-bottom: 24px;">合同编号：HT2026060014</div>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第一章 总则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第一条 为明确网络建设工程项目中甲乙双方的权利义务，依据《中华人民共和国民法典》及相关法律法规，双方本着平等互利、诚实信用的原则，经友好协商，就企业网络建设工程事宜达成如下协议。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二条 本合同所称"网络建设工程"，是指乙方根据甲方需求，进行企业局域网建设、无线网络覆盖、网络安全防护系统的设计、施工、调试及验收等全过程服务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三条 双方确认，本合同项下建设的网络系统所有权归甲方所有，乙方享有署名权。未经甲方书面同意，乙方不得将本网络系统设计用于其他商业用途。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第二章 工程内容与范围</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第四条 工程名称：企业综合网络建设工程。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第五条 工程范围包括以下内容：</p>
      <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
        <tr style="background: #f5f5f5;"><th style="border: 1px solid #ddd; padding: 8px;">序号</th><th style="border: 1px solid #ddd; padding: 8px;">工程模块</th><th style="border: 1px solid #ddd; padding: 8px;">内容描述</th><th style="border: 1px solid #ddd; padding: 8px;">工程量</th></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ddd; padding: 8px;">核心网络建设</td><td style="border: 1px solid #ddd; padding: 8px;">核心交换机、汇聚交换机、接入交换机部署</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">18层</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px;">无线网络覆盖</td><td style="border: 1px solid #ddd; padding: 8px;">企业级WiFi 6无线AP部署，全覆盖</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">200个AP</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">3</td><td style="border: 1px solid #ddd; padding: 8px;">网络安全系统</td><td style="border: 1px solid #ddd; padding: 8px;">防火墙、入侵检测、VPN网关部署</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1套</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">4</td><td style="border: 1px solid #ddd; padding: 8px;">网络机房建设</td><td style="border: 1px solid #ddd; padding: 8px;">机房装修、布线、配电、空调</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">200平米</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">5</td><td style="border: 1px solid #ddd; padding: 8px;">综合布线系统</td><td style="border: 1px solid #ddd; padding: 8px;">六类网线、光纤、配线架部署</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">5000点</td></tr>
      </table>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第六条 技术规格要求：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）核心交换机：华为S7700系列，背板带宽≥2Tbps，支持IPv6；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）无线AP：华为AirEngine 5760-10，支持WiFi 6，并发用户≥100；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）防火墙：华为USG6000E系列，吞吐量≥10Gbps；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）布线标准：符合GB50311-2016综合布线系统工程设计规范。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第七条 性能指标要求：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）网络覆盖率：有线网络覆盖率100%，无线网络覆盖率≥95%；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）网络带宽：核心层≥10Gbps，接入层≥1Gbps；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）网络延迟：局域网内延迟≤5ms；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）安全等级：符合网络安全等级保护二级要求。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第三章 工程进度与交付</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第八条 工程总周期为90天（约3个月），自合同签订之日起计算。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第九条 工程分阶段交付计划：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）第一阶段（第1-15天）：完成工程设计、方案评审、材料采购；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）第二阶段（第16-45天）：完成机房建设、综合布线、核心网络部署；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）第三阶段（第46-75天）：完成无线网络覆盖、安全系统部署、系统联调；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）第四阶段（第76-90天）：完成系统测试、用户培训、验收交付。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十条 乙方应在每个阶段完成后3个工作日内向甲方提交阶段成果报告。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十一条 交付物包括：完整的网络系统、设备清单、拓扑图、配置文档、测试报告、用户手册、运维手册。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第四章 费用与支付</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十二条 工程总费用为人民币捌拾伍万元整（¥850,000.00），含税价，税率9%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十三条 费用构成：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）设备采购费用：¥550,000.00；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）工程施工费用：¥200,000.00；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）设计调试费用：¥80,000.00；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）培训维护费用：¥20,000.00。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十四条 付款方式采用分期付款：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）合同签订后5个工作日内，甲方支付工程总费用的30%作为启动费用，即人民币贰拾伍万伍仟元整（¥255,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）第一阶段验收合格后5个工作日内，甲方支付工程总费用的20%，即人民币壹拾柒万元整（¥170,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）第二阶段验收合格后5个工作日内，甲方支付工程总费用的30%，即人民币贰拾伍万伍仟元整（¥255,000.00）；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）工程竣工验收合格后5个工作日内，甲方支付工程总费用的20%，即人民币壹拾柒万元整（¥170,000.00）。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十五条 乙方应在收到每笔款项后5个工作日内开具相应金额的增值税专用发票。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第五章 双方权利与义务</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十六条 甲方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）及时提供工程需求资料、现场条件、配合施工等；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）指定专人负责工程对接，配合乙方进行设计评审、系统测试等工作；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）按时支付工程费用；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对乙方提供的网络设计、技术文档等资料负有保密义务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十七条 乙方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）按照合同约定的时间、质量标准完成网络建设工程；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）配备具有相应资质和经验的技术人员参与工程建设；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）及时向甲方报告工程进展情况，接受甲方监督检查；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对甲方提供的业务资料、数据信息负有保密义务。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第六章 售后服务与维护</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十八条 乙方自系统验收之日起提供一年免费维护服务，维护内容包括：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）系统故障修复：乙方应在接到甲方故障报告后2小时内响应，8小时内提供解决方案；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）系统优化：根据甲方使用反馈，对网络性能进行持续优化；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）安全更新：及时修复系统安全漏洞，升级安全组件；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）定期巡检：每月进行一次现场巡检，检查设备运行状态。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十九条 一年免费维护期满后，甲方如需继续维护服务，双方可另行签订维护服务合同，维护费用按年度收取，标准为工程总费用的8%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十条 乙方应提供不少于3次的现场培训服务，每次培训时间不少于4小时，培训对象为甲方网络管理员和业务操作人员。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第七章 违约责任</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十一条 乙方逾期交付的，每逾期一日，应向甲方支付工程总费用0.3%的违约金；逾期超过30日的，甲方有权解除合同。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十二条 工程质量不符合合同约定的，乙方应负责修复或重新施工，由此产生的费用由乙方承担。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十三条 甲方逾期付款的，每逾期一日，应向乙方支付应付金额0.3%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十四条 任何一方违反保密义务的，应向守约方支付工程总费用15%的违约金。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第八章 争议解决与附则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十五条 双方在履行本合同过程中发生争议的，应首先通过友好协商解决；协商不成的，任何一方均可向合同签订地有管辖权的人民法院提起诉讼。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十六条 合同签订地为深圳市南山区。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十七条 本合同自双方签字盖章之日起生效。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十八条 本合同一式四份，甲方两份，乙方两份，具有同等法律效力。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十九条 本合同未尽事宜，双方可另行签订补充协议。</p>
      
      <div style="margin-top: 48px; display: flex; justify-content: space-between;">
        <div style="width: 45%;">
          <p style="text-align: left;">甲方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
        <div style="width: 45%;">
          <p style="text-align: left;">乙方（盖章）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：____年____月____日</p>
        </div>
      </div>
    </div>`,
    contentWordCount: 3280,
    attachments: ['招标文件.pdf', '技术方案.docx', '报价单.xlsx', '网络拓扑图.pdf'],
    remark: '本合同为年度重点工程项目，请相关部门重点关注进度，确保按时交付。',
    status: 'pending',
    createdBy: '李四',
    createdAt: '2026-05-08 10:00:00',
    updatedAt: '2026-05-08 16:00:00',
  },
  {
    id: '15',
    contractNo: 'HT2026060015',
    contractName: '培训服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '王五',
    department: '人力资源部',
    signDate: '2026-05-05',
    effectDate: '2026-05-10',
    startDate: '2026-05-10',
    endDate: '2026-12-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '王五', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '15', unitName: '中智培训机构', contactPerson: '朱十', contactPhone: '12300123000' },
    ],
    amount: { priceType: 'total', signAmount: 180000, isTaxIncluded: true, taxRate: 6 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>培训服务合同正文</p><p>培训内容：管理技能培训、专业技术培训、新员工入职培训。</p>',
    contentWordCount: 980,
    attachments: [],
    status: 'pending',
    createdBy: '王五',
    createdAt: '2026-05-05 11:00:00',
    updatedAt: '2026-05-05 17:00:00',
  },
  {
    id: '16',
    contractNo: 'HT2026060016',
    contractName: '设备租赁合同',
    contractType: '租赁合同',
    paymentType: 'payment',
    priceType: 'unit',
    isFramework: false,
    isSupplementary: false,
    handler: '赵六',
    department: '工程部',
    signDate: '2026-05-03',
    effectDate: '2026-05-05',
    startDate: '2026-05-05',
    endDate: '2026-11-05',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '赵六', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '16', unitName: '三一重工设备租赁公司', contactPerson: '陈三', contactPhone: '13000130000' },
    ],
    amount: { priceType: 'unit', unitPrice: 8000, measureUnit: '元/台/月', estimatedQuantity: 5, estimatedTotalAmount: 240000 },
    deposit: { required: true, amount: 50000, paymentMethod: 'cash', deadline: '2026-05-10' },
    contentMode: 'online',
    contentText: '<p>设备租赁合同正文</p><p>租赁设备：挖掘机5台、吊车2台、压路机1台。</p>',
    contentWordCount: 1100,
    attachments: ['设备清单.xlsx', '租赁报价单.pdf', '设备保险证明.pdf', '设备验收标准.docx'],
    remark: '设备租赁周期较长，需定期检查设备状态并做好维护记录，确保设备安全运行。',
    status: 'pending',
    createdBy: '赵六',
    createdAt: '2026-05-03 09:00:00',
    updatedAt: '2026-05-03 14:00:00',
  },
  {
    id: '17',
    contractNo: 'HT2026060017',
    contractName: '工程造价咨询合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'rate',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '工程部',
    signDate: '2026-05-01',
    effectDate: '2026-05-05',
    startDate: '2026-05-05',
    endDate: '2027-05-04',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '17', unitName: '中建工程造价咨询公司', contactPerson: '刘一', contactPhone: '12200122000' },
    ],
    amount: { priceType: 'rate', rate: 0.5, rateUnit: '%', baseAmount: 5000000, estimatedTotalAmount: 250000 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>工程造价咨询合同正文</p><p>服务内容：工程预算编制、结算审核、全过程造价控制。</p>',
    contentWordCount: 1650,
    attachments: [],
    status: 'pending',
    createdBy: '张三',
    createdAt: '2026-05-01 10:00:00',
    updatedAt: '2026-05-01 16:00:00',
  },
  {
    id: '18',
    contractNo: 'HT2026060018',
    contractName: '食堂承包服务合同',
    contractType: '服务合同',
    paymentType: 'receipt',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '行政部',
    signDate: '2026-04-28',
    effectDate: '2026-05-01',
    startDate: '2026-05-01',
    endDate: '2027-04-30',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '18', unitName: '深圳餐饮管理公司', contactPerson: '黄二', contactPhone: '12100121000' },
    ],
    amount: { priceType: 'total', signAmount: 680000, isTaxIncluded: true, taxRate: 6 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>食堂承包服务合同正文</p><p>服务内容：员工食堂运营管理、早中晚餐供应、食品安全管理。</p>',
    contentWordCount: 1420,
    attachments: [],
    status: 'pending',
    createdBy: '李四',
    createdAt: '2026-04-28 09:00:00',
    updatedAt: '2026-04-28 15:00:00',
  },

  // ========== 已通过状态（5条）==========
  {
    id: '19',
    contractNo: 'HT2026060019',
    contractName: '空调设备采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '赵六',
    department: '采购部',
    signDate: '2026-04-20',
    effectDate: '2026-04-25',
    startDate: '2026-04-25',
    endDate: '2026-10-25',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '赵六', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '19', unitName: '格力空调设备公司', contactPerson: '秦一', contactPhone: '12200122000' },
    ],
    amount: { priceType: 'total', signAmount: 350000, isTaxIncluded: true, taxRate: 13, taxAmount: 40176.99, excludeTaxAmount: 309823.01 },
    deposit: { required: true, amount: 35000, paymentMethod: 'cash', deadline: '2026-04-30', receiveStatus: 'received', refundStatus: 'none' },
    contentMode: 'online',
    contentText: '<p>空调设备采购合同正文</p><p>采购清单：格力中央空调VRV系统，制冷量500KW，含安装调试。</p>',
    contentWordCount: 1350,
    attachments: [],
    status: 'approved',
    createdBy: '赵六',
    createdAt: '2026-04-20 09:00:00',
    updatedAt: '2026-04-25 15:00:00',
  },
  {
    id: '20',
    contractNo: 'HT2026060020',
    contractName: '软件许可合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '信息部',
    signDate: '2026-04-15',
    effectDate: '2026-04-20',
    startDate: '2026-04-20',
    endDate: '2027-04-19',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '20', unitName: '微软软件公司', contactPerson: '尤二', contactPhone: '12100121000' },
    ],
    amount: { priceType: 'total', signAmount: 220000, isTaxIncluded: true, taxRate: 6, taxAmount: 12452.83, excludeTaxAmount: 207547.17 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>软件许可合同正文</p><p>许可软件：Microsoft Office 365企业版500用户、Windows Server 2022标准版10套。</p>',
    contentWordCount: 720,
    attachments: [],
    status: 'approved',
    createdBy: '张三',
    createdAt: '2026-04-15 10:00:00',
    updatedAt: '2026-04-20 16:00:00',
  },
  {
    id: '21',
    contractNo: 'HT2026060021',
    contractName: '办公家具采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '采购部',
    signDate: '2026-04-10',
    effectDate: '2026-04-15',
    startDate: '2026-04-15',
    endDate: '2026-04-30',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '21', unitName: '震旦办公家具公司', contactPerson: '潘三', contactPhone: '12000120000' },
    ],
    amount: { priceType: 'total', signAmount: 280000, isTaxIncluded: true, taxRate: 13, taxAmount: 32123.89, excludeTaxAmount: 247876.11 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>办公家具采购合同正文</p><p>采购清单：办公桌100张、办公椅200把、会议桌5张、文件柜50个。</p>',
    contentWordCount: 980,
    attachments: [],
    status: 'approved',
    createdBy: '李四',
    createdAt: '2026-04-10 09:00:00',
    updatedAt: '2026-04-15 14:00:00',
  },
  {
    id: '22',
    contractNo: 'HT2026060022',
    contractName: '车辆租赁合同',
    contractType: '租赁合同',
    paymentType: 'payment',
    priceType: 'unit',
    isFramework: false,
    isSupplementary: false,
    handler: '王五',
    department: '行政部',
    signDate: '2026-04-05',
    effectDate: '2026-04-10',
    startDate: '2026-04-10',
    endDate: '2028-04-09',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '王五', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '22', unitName: '神州租车公司', contactPerson: '田四', contactPhone: '11900119000' },
    ],
    amount: { priceType: 'unit', unitPrice: 4500, measureUnit: '元/辆/月', estimatedQuantity: 10, estimatedTotalAmount: 1080000 },
    deposit: { required: true, amount: 100000, paymentMethod: 'cash', deadline: '2026-04-15', receiveStatus: 'received', refundStatus: 'none' },
    contentMode: 'online',
    contentText: '<p>车辆租赁合同正文</p><p>租赁车辆：商务车5辆、轿车5辆，含保险、保养、年检服务。</p>',
    contentWordCount: 1250,
    attachments: [],
    status: 'approved',
    createdBy: '王五',
    createdAt: '2026-04-05 10:00:00',
    updatedAt: '2026-04-10 16:00:00',
  },
  {
    id: '23',
    contractNo: 'HT2026060023',
    contractName: '审计服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '赵六',
    department: '财务部',
    signDate: '2026-04-01',
    effectDate: '2026-04-05',
    startDate: '2026-04-05',
    endDate: '2026-12-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '赵六', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '23', unitName: '普华永道会计师事务所', contactPerson: '蔡五', contactPhone: '11800118000' },
    ],
    amount: { priceType: 'total', signAmount: 380000, isTaxIncluded: true, taxRate: 6, taxAmount: 21509.43, excludeTaxAmount: 358490.57 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>审计服务合同正文</p><p>服务内容：年度财务审计、内部控制审计、专项审计。</p>',
    contentWordCount: 1100,
    attachments: [],
    status: 'approved',
    createdBy: '赵六',
    createdAt: '2026-04-01 09:00:00',
    updatedAt: '2026-04-05 15:00:00',
  },

  // ========== 已驳回状态（3条）==========
  {
    id: '24',
    contractNo: 'HT2026060024',
    contractName: '装修工程合同',
    contractType: '工程合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '行政部',
    signDate: '2026-03-25',
    effectDate: '2026-04-01',
    startDate: '2026-04-01',
    endDate: '2026-07-01',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '24', unitName: '深圳装修公司', contactPerson: '许三', contactPhone: '12000120000' },
    ],
    amount: { priceType: 'total', signAmount: 650000, isTaxIncluded: true, taxRate: 9 },
    deposit: { required: true, amount: 65000, paymentMethod: 'cash', deadline: '2026-04-05' },
    contentMode: 'online',
    contentText: '<p>装修工程合同正文</p><p>工程内容：办公室装修改造，面积2000平米，含设计、施工、材料。</p>',
    contentWordCount: 1800,
    attachments: [],
    status: 'rejected',
    createdBy: '李四',
    createdAt: '2026-03-25 09:00:00',
    updatedAt: '2026-03-28 14:00:00',
  },
  {
    id: '25',
    contractNo: 'HT2026060025',
    contractName: '大宗物资采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '采购部',
    signDate: '2026-03-20',
    effectDate: '2026-03-25',
    startDate: '2026-03-25',
    endDate: '2026-06-25',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '25', unitName: '宝钢集团', contactPerson: '严六', contactPhone: '11700117000' },
    ],
    amount: { priceType: 'total', signAmount: 1200000, isTaxIncluded: true, taxRate: 13 },
    deposit: { required: true, amount: 120000, paymentMethod: 'guarantee', deadline: '2026-03-30' },
    contentMode: 'online',
    contentText: '<p>大宗物资采购合同正文</p><p>采购物资：钢材500吨、铝材200吨、铜材50吨。</p>',
    contentWordCount: 2100,
    attachments: [],
    status: 'rejected',
    createdBy: '张三',
    createdAt: '2026-03-20 10:00:00',
    updatedAt: '2026-03-23 16:00:00',
  },
  {
    id: '26',
    contractNo: 'HT2026060026',
    contractName: '海外技术服务合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '王五',
    department: '技术部',
    signDate: '2026-03-15',
    effectDate: '2026-03-20',
    startDate: '2026-03-20',
    endDate: '2026-12-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '王五', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '26', unitName: 'IBM技术服务公司', contactPerson: '魏七', contactPhone: '11600116000' },
    ],
    amount: { priceType: 'total', signAmount: 950000, isTaxIncluded: true, taxRate: 6 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>海外技术服务合同正文</p><p>服务内容：系统架构咨询、技术培训、驻场技术支持。</p>',
    contentWordCount: 1560,
    attachments: [],
    status: 'rejected',
    createdBy: '王五',
    createdAt: '2026-03-15 11:00:00',
    updatedAt: '2026-03-18 17:00:00',
  },

  // ========== 已终止状态（2条）==========
  {
    id: '27',
    contractNo: 'HT2026060027',
    contractName: '临时仓储合同',
    contractType: '租赁合同',
    paymentType: 'payment',
    priceType: 'unit',
    isFramework: false,
    isSupplementary: false,
    handler: '王五',
    department: '物流部',
    signDate: '2026-02-01',
    effectDate: '2026-02-05',
    startDate: '2026-02-05',
    endDate: '2026-05-05',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '王五', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '27', unitName: '深圳仓储公司', contactPerson: '何四', contactPhone: '11900119000' },
    ],
    amount: { priceType: 'unit', unitPrice: 18, measureUnit: '元/平米/天', estimatedQuantity: 800, estimatedTotalAmount: 129600 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>临时仓储合同正文</p><p>租赁面积：800平米，用于临时存放原材料。</p>',
    contentWordCount: 650,
    attachments: [],
    status: 'terminated',
    createdBy: '王五',
    createdAt: '2026-02-01 10:00:00',
    updatedAt: '2026-04-15 11:00:00',
  },
  {
    id: '28',
    contractNo: 'HT2026060028',
    contractName: '短期项目外包合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '赵六',
    department: '技术部',
    signDate: '2026-01-15',
    effectDate: '2026-01-20',
    startDate: '2026-01-20',
    endDate: '2026-04-20',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '赵六', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '28', unitName: '软通动力外包公司', contactPerson: '陶八', contactPhone: '11500115000' },
    ],
    amount: { priceType: 'total', signAmount: 420000, isTaxIncluded: true, taxRate: 6 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>短期项目外包合同正文</p><p>外包内容：移动端APP开发项目，开发周期3个月。</p>',
    contentWordCount: 980,
    attachments: [],
    status: 'terminated',
    createdBy: '赵六',
    createdAt: '2026-01-15 09:00:00',
    updatedAt: '2026-04-10 14:00:00',
  },

  // ========== 已完成状态（2条）==========
  {
    id: '29',
    contractNo: 'HT2026060029',
    contractName: '消防设备采购合同',
    contractType: '采购合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '张三',
    department: '行政部',
    signDate: '2026-01-10',
    effectDate: '2026-01-15',
    startDate: '2026-01-15',
    endDate: '2026-02-15',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '张三', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '29', unitName: '海湾消防设备公司', contactPerson: '姜九', contactPhone: '11400114000' },
    ],
    amount: { priceType: 'total', signAmount: 180000, isTaxIncluded: true, taxRate: 13, taxAmount: 20619.47, excludeTaxAmount: 159380.53 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>消防设备采购合同正文</p><p>采购清单：消防报警系统、灭火器200个、消防栓30套。</p>',
    contentWordCount: 880,
    attachments: [],
    status: 'completed',
    createdBy: '张三',
    createdAt: '2026-01-10 10:00:00',
    updatedAt: '2026-02-15 16:00:00',
  },
  {
    id: '30',
    contractNo: 'HT2026060030',
    contractName: '年度法律顾问合同',
    contractType: '服务合同',
    paymentType: 'payment',
    priceType: 'total',
    isFramework: false,
    isSupplementary: false,
    handler: '李四',
    department: '法务部',
    signDate: '2026-01-01',
    effectDate: '2026-01-05',
    startDate: '2026-01-05',
    endDate: '2026-12-31',
    parties: [
      { id: '1', role: 'partyA', unitId: '1', unitName: '本公司', contactPerson: '李四', contactPhone: '13800138000' },
      { id: '2', role: 'partyB', unitId: '30', unitName: '金杜律师事务所', contactPerson: '白十', contactPhone: '11300113000' },
    ],
    amount: { priceType: 'total', signAmount: 300000, isTaxIncluded: true, taxRate: 6, taxAmount: 16981.13, excludeTaxAmount: 283018.87 },
    deposit: { required: false },
    contentMode: 'online',
    contentText: '<p>年度法律顾问合同正文</p><p>服务内容：日常法律咨询、合同审查、诉讼代理、法律培训。</p>',
    contentWordCount: 1200,
    attachments: [],
    status: 'completed',
    createdBy: '李四',
    createdAt: '2026-01-01 09:00:00',
    updatedAt: '2026-12-31 17:00:00',
  },
];

// Mock 数据：合同范本列表（与 contractTemplate.ts 保持一致）
const mockTemplates: ContractTemplate[] = [
  { id: '1', name: '标准采购合同模板', contractType: '采购合同', version: 'v1.0', content: '<h1>采购合同</h1><p>甲方：{{甲方名称}}</p><p>乙方：{{乙方名称}}</p><p>合同编号：{{合同编号}}</p><p>合同金额：{{合同金额}}</p>', updatedAt: '2025-01-15', status: 'enabled' },
  { id: '2', name: 'IT服务合同模板', contractType: '服务合同', version: 'v2.0', content: '<h1>服务合同</h1><p>甲方：{{甲方名称}}</p><p>乙方：{{乙方名称}}</p><p>服务期限：{{生效日期}} 至 {{终止日期}}</p>', updatedAt: '2025-02-20', status: 'enabled' },
  { id: '3', name: '办公场所租赁合同', contractType: '租赁合同', version: 'v1.0', content: '<h1>租赁合同</h1><p>出租方：{{甲方名称}}</p><p>承租方：{{乙方名称}}</p><p>租赁期限：{{生效日期}} 至 {{终止日期}}</p>', updatedAt: '2025-01-05', status: 'enabled' },
  { id: '4', name: '劳动合同模板', contractType: '劳动合同', version: 'v3.0', content: '<h1>劳动合同</h1><p>用人单位：{{甲方名称}}</p><p>劳动者：{{乙方名称}}</p>', updatedAt: '2025-03-01', status: 'enabled' },
  { id: '5', name: '工程建设合同模板', contractType: '工程合同', version: 'v1.5', content: '<h1>工程建设合同</h1><p>发包人：{{甲方名称}}</p><p>承包人：{{乙方名称}}</p><p>合同价款：{{合同金额}}</p>', updatedAt: '2025-04-10', status: 'enabled' },
  { id: '7', name: '咨询服务合同模板', contractType: '服务合同', version: 'v1.0', content: '<h1>咨询服务合同</h1><p>委托方：{{甲方名称}}</p><p>咨询方：{{乙方名称}}</p>', updatedAt: '2025-02-10', status: 'enabled' },
  { id: '8', name: '设备维护合同模板', contractType: '服务合同', version: 'v1.2', content: '<h1>设备维护合同</h1><p>甲方：{{甲方名称}}</p><p>乙方：{{乙方名称}}</p>', updatedAt: '2025-04-15', status: 'enabled' },
];

/**
 * 获取合同列表
 * @param filter 筛选条件
 * @returns 合同列表
 */
export async function getContractList(filter?: ContractFilter): Promise<ApiResponse<Contract[]>> {
  await delay(500);
  let result = [...mockContracts];
  // 应用筛选条件
  if (filter) {
    if (filter.keyword) {
      const kw = filter.keyword.toLowerCase();
      result = result.filter(c => c.contractNo.toLowerCase().includes(kw) || c.contractName.toLowerCase().includes(kw));
    }
    if (filter.paymentType && filter.paymentType !== 'all') {
      result = result.filter(c => c.paymentType === filter.paymentType);
    }
    if (filter.priceType && filter.priceType !== 'all') {
      result = result.filter(c => c.priceType === filter.priceType);
    }
    if (filter.status && filter.status !== 'all') {
      result = result.filter(c => c.status === filter.status);
    }
    if (filter.isFramework !== undefined && filter.isFramework !== 'all') {
      result = result.filter(c => c.isFramework === filter.isFramework);
    }
  }
  return { success: true, data: result };
}

/**
 * 根据 ID 获取合同详情
 * @param id 合同 ID
 * @returns 合同详情
 */
export async function getContractDetail(id: string): Promise<ApiResponse<Contract>> {
  await delay(300);
  const contract = mockContracts.find(c => c.id === id);
  if (contract) {
    return { success: true, data: contract };
  }
  return { success: false, data: null as unknown as Contract, message: '合同不存在' };
}

/**
 * 创建合同
 * @param data 合同数据
 * @returns 创建后的合同
 */
export async function createContract(data: Partial<Contract>): Promise<ApiResponse<Contract>> {
  await delay(500);
  const newContract: Contract = {
    id: String(Date.now()),
    contractNo: data.contractNo || generateContractNo(),
    contractName: data.contractName || '',
    contractType: data.contractType || '采购合同',
    paymentType: data.paymentType || 'payment',
    priceType: data.priceType || 'total',
    isFramework: data.isFramework || false,
    isSupplementary: data.isSupplementary || false,
    handler: data.handler || '当前用户',
    department: data.department || '默认部门',
    signDate: data.signDate || '',
    effectDate: data.effectDate || '',
    startDate: data.startDate || '',
    endDate: data.endDate || '',
    parties: data.parties || [],
    amount: data.amount || { priceType: 'total' },
    deposit: data.deposit || { required: false },
    contentMode: data.contentMode || 'online',
    contentText: data.contentText || '',
    contentFile: data.contentFile,
    contentFileName: data.contentFileName,
    contentWordCount: data.contentWordCount || 0,
    attachments: data.attachments || [],
    remark: data.remark,
    status: data.status || 'drafting',
    createdBy: data.createdBy || '当前用户',
    createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
  };
  mockContracts.unshift(newContract);
  return { success: true, data: newContract };
}

/**
 * 更新合同
 * @param id 合同 ID
 * @param data 更新数据
 * @returns 更新后的合同
 */
export async function updateContract(id: string, data: Partial<Contract>): Promise<ApiResponse<Contract>> {
  await delay(500);
  const index = mockContracts.findIndex(c => c.id === id);
  if (index === -1) {
    return { success: false, data: null as unknown as Contract, message: '合同不存在' };
  }
  mockContracts[index] = { ...mockContracts[index], ...data, updatedAt: new Date().toISOString().replace('T', ' ').slice(0, 19) };
  return { success: true, data: mockContracts[index] };
}

/**
 * 删除合同
 * @param id 合同 ID
 * @returns 删除结果
 */
export async function deleteContract(id: string): Promise<ApiResponse<void>> {
  await delay(300);
  const index = mockContracts.findIndex(c => c.id === id);
  if (index === -1) {
    return { success: false, data: undefined, message: '合同不存在' };
  }
  mockContracts.splice(index, 1);
  return { success: true, data: undefined };
}

/**
 * 提交合同审批
 * @param id 合同 ID
 * @returns 更新后的合同
 */
export async function submitContract(id: string): Promise<ApiResponse<Contract>> {
  await delay(500);
  const index = mockContracts.findIndex(c => c.id === id);
  if (index === -1) {
    return { success: false, data: null as unknown as Contract, message: '合同不存在' };
  }
  mockContracts[index].status = 'pending';
  mockContracts[index].updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return { success: true, data: mockContracts[index] };
}

/**
 * 撤回合同审批
 * @param id 合同 ID
 * @returns 更新后的合同
 */
export async function withdrawContract(id: string): Promise<ApiResponse<Contract>> {
  await delay(500);
  const index = mockContracts.findIndex(c => c.id === id);
  if (index === -1) {
    return { success: false, data: null as unknown as Contract, message: '合同不存在' };
  }
  mockContracts[index].status = 'draft';
  mockContracts[index].updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return { success: true, data: mockContracts[index] };
}

/**
 * 审批通过合同
 * @param id 合同 ID
 * @returns 更新后的合同
 */
export async function approveContract(id: string): Promise<ApiResponse<Contract>> {
  await delay(500);
  const index = mockContracts.findIndex(c => c.id === id);
  if (index === -1) {
    return { success: false, data: null as unknown as Contract, message: '合同不存在' };
  }
  if (mockContracts[index].status !== 'pending') {
    return { success: false, data: null as unknown as Contract, message: '只有审批中的合同可审批' };
  }
  mockContracts[index].status = 'completed';
  mockContracts[index].updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return { success: true, data: mockContracts[index] };
}

/**
 * 获取合同范本列表
 * @returns 范本列表（仅返回启用的）
 */
export async function getContractTemplateList(): Promise<ApiResponse<ContractTemplate[]>> {
  await delay(300);
  return { success: true, data: mockTemplates.filter(t => t.status === 'enabled') };
}

/**
 * 根据 ID 获取范本详情
 * @param id 范本 ID
 * @returns 范本详情
 */
export async function getContractTemplateDetail(id: string): Promise<ApiResponse<ContractTemplate>> {
  await delay(200);
  const template = mockTemplates.find(t => t.id === id);
  if (template) {
    return { success: true, data: template };
  }
  return { success: false, data: null as unknown as ContractTemplate, message: '范本不存在' };
}

/**
 * 更新合同正文内容
 * @param id 合同 ID
 * @param content 正文内容
 * @param wordCount 字数
 * @returns 更新后的合同
 */
export async function updateContractContent(id: string, content: string, wordCount: number): Promise<ApiResponse<Contract>> {
  await delay(300);
  const index = mockContracts.findIndex(c => c.id === id);
  if (index === -1) {
    return { success: false, data: null as unknown as Contract, message: '合同不存在' };
  }
  mockContracts[index].contentText = content;
  mockContracts[index].contentWordCount = wordCount;
  mockContracts[index].updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return { success: true, data: mockContracts[index] };
}

/**
 * 完成正文起草，状态从 drafting 变为 pending_approval（待发起）
 * @param id 合同 ID
 * @returns 更新后的合同
 */
export async function finishDrafting(id: string): Promise<ApiResponse<Contract>> {
  await delay(300);
  const index = mockContracts.findIndex(c => c.id === id);
  if (index === -1) {
    return { success: false, data: null as unknown as Contract, message: '合同不存在' };
  }
  mockContracts[index].status = 'pending_approval';
  mockContracts[index].updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  return { success: true, data: mockContracts[index] };
}

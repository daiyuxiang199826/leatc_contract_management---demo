import type { ContractTemplate, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateTemplateNo = () => {
  const now = new Date();
  const dateStr = now.getFullYear().toString() +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `TPL-${dateStr}-${random}`;
};

const mockTemplates: ContractTemplate[] = [
  {
    id: '1',
    templateNo: 'TPL-20250101-0001',
    name: '标准采购合同模板',
    contractType: '采购合同',
    scopeDescription: '适用于公司各类物资、设备、原材料采购业务，包含标准条款和验收要求',
    version: 'v1.0',
    status: 'enabled',
    contentMode: 'online',
    content: `<div style="text-align: center; font-family: 'SimSun', serif;">
      <div style="color: #c00000; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin-bottom: 8px;">采 购 合 同</div>
      <div style="border-bottom: 3px double #c00000; margin: 16px auto; width: 80%;"></div>
      <div style="font-size: 14px; margin-bottom: 24px;">合同编号：{{合同编号}}</div>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第一章 总则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第一条 为规范采购行为，明确双方权利义务，依据《中华人民共和国民法典》及相关法律法规，甲乙双方本着平等自愿、诚实信用的原则，经友好协商，就采购事宜达成如下协议。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二条 本合同适用于甲方向乙方采购物资、设备、原材料等商品交易行为。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三条 双方在履行本合同过程中，应遵守国家法律法规，遵循商业道德，维护市场秩序。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第二章 合同标的</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第四条 采购标的明细如下：</p>
      <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
        <tr style="background: #f5f5f5;"><th style="border: 1px solid #ddd; padding: 8px;">序号</th><th style="border: 1px solid #ddd; padding: 8px;">商品名称</th><th style="border: 1px solid #ddd; padding: 8px;">规格型号</th><th style="border: 1px solid #ddd; padding: 8px;">数量</th><th style="border: 1px solid #ddd; padding: 8px;">单价（元）</th><th style="border: 1px solid #ddd; padding: 8px;">金额（元）</th></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ddd; padding: 8px;">{{商品名称}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{规格型号}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{{数量}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{单价}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{金额}}</td></tr>
        <tr style="background: #f5f5f5;"><td style="border: 1px solid #ddd; padding: 8px; text-align: center;" colspan="4">合计</td><td style="border: 1px solid #ddd; padding: 8px;"></td><td style="border: 1px solid #ddd; padding: 8px; text-align: right; font-weight: bold;">{{合同金额}}</td></tr>
      </table>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第五条 乙方应保证所提供商品为全新正品，符合国家质量标准，具有完整的产品合格证。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第三章 交货与验收</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第六条 乙方应在合同签订后{{交货天数}}个工作日内将全部商品送达甲方指定地点。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第七条 甲方应在收到商品后3个工作日内组织验收，验收内容包括：数量核对、外观检查、功能测试等。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第八条 验收合格后，甲方应签署验收确认书；验收不合格的，乙方应在5个工作日内更换或修复。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第四章 付款方式</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第九条 合同总金额为人民币{{合同金额}}元整，含税价，税率13%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十条 付款方式采用分期付款：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）合同签订后5个工作日内，甲方支付合同总额的30%作为预付款；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）商品全部送达并验收合格后5个工作日内，甲方支付合同总额的60%；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）保修期满一年后5个工作日内，甲方支付合同总额的10%作为尾款。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第五章 保修与服务</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十一条 乙方对所提供商品提供{{保修年限}}年免费保修服务，保修期自验收合格之日起计算。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十二条 保修期内，商品出现非人为损坏的故障，乙方应在接到甲方通知后24小时内响应。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十三条 乙方应提供商品操作培训服务，培训时间不少于4小时。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第六章 违约责任</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十四条 乙方逾期交货的，每逾期一日，应向甲方支付合同总额0.5%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十五条 甲方逾期付款的，每逾期一日，应向乙方支付应付金额0.5%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十六条 商品质量不符合约定的，乙方应负责更换或修复，由此产生的费用由乙方承担。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第七章 争议解决</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十七条 双方在履行本合同过程中发生争议的，应首先通过友好协商解决。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十八条 协商不成的，任何一方均可向合同签订地有管辖权的人民法院提起诉讼。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第八章 附则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十九条 本合同自双方签字盖章之日起生效。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十条 本合同一式四份，甲方两份，乙方两份，具有同等法律效力。</p>
      
      <div style="margin-top: 48px; display: flex; justify-content: space-between;">
        <div style="width: 45%;">
          <p style="text-align: left;">甲方（盖章）：{{甲方名称}}</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：{{签订日期}}</p>
        </div>
        <div style="width: 45%;">
          <p style="text-align: left;">乙方（盖章）：{{乙方名称}}</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：{{签订日期}}</p>
        </div>
      </div>
    </div>`,
    attachments: [],
    remark: '基础版本，适用于一般采购场景',
    createdBy: 'admin',
    createdAt: '2025-01-01 09:00:00',
    updatedAt: '2025-01-15 14:30:00',
  },
  {
    id: '2',
    templateNo: 'TPL-20250102-0002',
    name: 'IT服务合同模板',
    contractType: '服务合同',
    scopeDescription: '适用于IT系统开发、运维服务、技术支持等服务类合同',
    version: 'v2.0',
    status: 'enabled',
    contentMode: 'online',
    content: `<div style="text-align: center; font-family: 'SimSun', serif;">
      <div style="color: #c00000; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin-bottom: 8px;">IT 技 术 服务 合 同</div>
      <div style="border-bottom: 3px double #c00000; margin: 16px auto; width: 80%;"></div>
      <div style="font-size: 14px; margin-bottom: 24px;">合同编号：{{合同编号}}</div>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第一章 总则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第一条 为明确IT技术服务项目中甲乙双方的权利义务，依据《中华人民共和国民法典》及相关法律法规，双方本着平等互利、诚实信用的原则，经友好协商，就IT技术服务事宜达成如下协议。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二条 本合同所称"IT技术服务"，是指乙方根据甲方需求，提供信息系统开发、运维管理、技术支持、数据处理、网络安全等专业技术服务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三条 双方确认，本合同项下开发的信息系统所有权归甲方所有，乙方享有署名权。未经甲方书面同意，乙方不得将本系统用于其他商业用途。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第二章 服务内容与范围</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第四条 服务名称：{{服务名称}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第五条 服务范围包括以下内容：</p>
      <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
        <tr style="background: #f5f5f5;"><th style="border: 1px solid #ddd; padding: 8px;">序号</th><th style="border: 1px solid #ddd; padding: 8px;">服务模块</th><th style="border: 1px solid #ddd; padding: 8px;">内容描述</th><th style="border: 1px solid #ddd; padding: 8px;">交付物</th></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块1名称}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块1描述}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块1交付物}}</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块2名称}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块2描述}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块2交付物}}</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">3</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块3名称}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块3描述}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{模块3交付物}}</td></tr>
      </table>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第六条 技术规格要求：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）系统架构：{{系统架构要求}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）性能指标：{{性能指标要求}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）安全等级：{{安全等级要求}}。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第三章 服务进度与交付</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第七条 服务总周期为{{服务周期}}天，自合同签订之日起计算。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第八条 服务分阶段交付计划：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）第一阶段（第1-{{阶段1天数}}天）：完成需求调研、方案设计、原型开发；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）第二阶段（第{{阶段1天数}}+1-{{阶段2天数}}天）：完成系统开发、功能测试、集成调试；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）第三阶段（第{{阶段2天数}}+1-{{服务周期}}天）：完成系统部署、用户培训、验收交付。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第九条 乙方应在每个阶段完成后3个工作日内向甲方提交阶段成果报告。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十条 交付物包括：完整的系统程序、源代码、设计文档、测试报告、用户手册、运维手册。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第四章 费用与支付</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十一条 服务总费用为人民币{{合同金额}}元整，含税价，税率6%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十二条 费用构成：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）开发费用：{{开发费用}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）测试费用：{{测试费用}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）培训费用：{{培训费用}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）维护费用：{{维护费用}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十三条 付款方式采用分期付款：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）合同签订后5个工作日内，甲方支付服务总费用的30%作为启动费用；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）第一阶段验收合格后5个工作日内，甲方支付服务总费用的30%；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）系统竣工验收合格后5个工作日内，甲方支付服务总费用的40%。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第五章 服务质量保证</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十四条 乙方应保证所提供的服务符合合同约定的技术规格和质量标准。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十五条 SLA服务水平承诺：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）系统可用性：≥99.9%；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）故障响应时间：≤2小时；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）故障修复时间：≤8小时。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十六条 乙方自系统验收之日起提供{{免费维护年限}}年免费维护服务。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第六章 双方权利与义务</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十七条 甲方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）及时提供业务需求资料、测试数据、现场条件等；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）指定专人负责项目对接，配合乙方进行需求调研、系统测试等工作；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）按时支付服务费用；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对乙方提供的技术方案、源代码等资料负有保密义务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十八条 乙方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）按照合同约定的时间、质量标准完成IT技术服务；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）配备具有相应资质和经验的技术人员参与项目；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）及时向甲方报告项目进展情况，接受甲方监督检查；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对甲方提供的业务资料、数据信息负有保密义务。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第七章 违约责任</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十九条 乙方逾期交付的，每逾期一日，应向甲方支付服务总费用0.3%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十条 服务质量不符合合同约定的，乙方应负责修复或重新开发，由此产生的费用由乙方承担。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十一条 甲方逾期付款的，每逾期一日，应向乙方支付应付金额0.3%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十二条 任何一方违反保密义务的，应向守约方支付服务总费用15%的违约金。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第八章 争议解决与附则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十三条 双方在履行本合同过程中发生争议的，应首先通过友好协商解决。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十四条 协商不成的，任何一方均可向合同签订地有管辖权的人民法院提起诉讼。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十五条 合同签订地为深圳市南山区。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十六条 本合同自双方签字盖章之日起生效。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十七条 本合同一式四份，甲方两份，乙方两份，具有同等法律效力。</p>
      
      <div style="margin-top: 48px; display: flex; justify-content: space-between;">
        <div style="width: 45%;">
          <p style="text-align: left;">甲方（盖章）：{{甲方名称}}</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：{{签订日期}}</p>
        </div>
        <div style="width: 45%;">
          <p style="text-align: left;">乙方（盖章）：{{乙方名称}}</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：{{签订日期}}</p>
        </div>
      </div>
    </div>`,
    attachments: [],
    remark: 'v2.0版本增加了SLA条款',
    createdBy: 'admin',
    createdAt: '2025-01-02 10:00:00',
    updatedAt: '2025-02-20 16:00:00',
  },
  {
    id: '3',
    templateNo: 'TPL-20250105-0003',
    name: '办公场所租赁合同',
    contractType: '租赁合同',
    scopeDescription: '适用于办公场所、厂房、仓库等不动产租赁业务',
    version: 'v1.0',
    status: 'enabled',
    contentMode: 'online',
    content: '<h1>租赁合同</h1><p>出租方：{{甲方名称}}</p><p>承租方：{{乙方名称}}</p><p>租赁期限：{{生效日期}} 至 {{终止日期}}</p>',
    attachments: [],
    remark: '',
    createdBy: 'developer',
    createdAt: '2025-01-05 11:30:00',
    updatedAt: '2025-01-05 11:30:00',
  },
  {
    id: '4',
    templateNo: 'TPL-20250110-0004',
    name: '劳动合同模板',
    contractType: '劳动合同',
    scopeDescription: '适用于公司正式员工劳动合同签订，符合劳动法要求',
    version: 'v3.0',
    status: 'enabled',
    contentMode: 'online',
    content: '<h1>劳动合同</h1><p>用人单位：{{甲方名称}}</p><p>劳动者：{{乙方名称}}</p>',
    attachments: [],
    remark: '已通过法务审核',
    createdBy: 'admin',
    createdAt: '2025-01-10 09:00:00',
    updatedAt: '2025-03-01 10:00:00',
  },
  {
    id: '5',
    templateNo: 'TPL-20250115-0005',
    name: '工程建设合同模板',
    contractType: '工程合同',
    scopeDescription: '适用于各类工程建设、施工项目，包含工程量清单、进度款支付等条款',
    version: 'v1.5',
    status: 'enabled',
    contentMode: 'online',
    content: `<div style="text-align: center; font-family: 'SimSun', serif;">
      <div style="color: #c00000; font-size: 32px; font-weight: bold; letter-spacing: 8px; margin-bottom: 8px;">工 程 建 设 合 同</div>
      <div style="border-bottom: 3px double #c00000; margin: 16px auto; width: 80%;"></div>
      <div style="font-size: 14px; margin-bottom: 24px;">合同编号：{{合同编号}}</div>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第一章 总则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第一条 为明确工程建设项目中甲乙双方的权利义务，依据《中华人民共和国民法典》、《中华人民共和国建筑法》及相关法律法规，双方本着平等互利、诚实信用的原则，经友好协商，就工程建设事宜达成如下协议。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二条 本合同所称"工程建设"，是指乙方根据甲方需求，进行土木工程、建筑工程、线路管道和设备安装工程及装修工程的新建、扩建、改建等活动。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三条 双方确认，本合同项下建设的工程所有权归甲方所有，乙方享有署名权。未经甲方书面同意，乙方不得将本工程设计用于其他商业用途。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第二章 工程概况</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第四条 工程名称：{{工程名称}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第五条 工程地点：{{工程地点}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第六条 工程规模：{{工程规模}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第七条 工程内容：{{工程内容描述}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第八条 工程承包范围：</p>
      <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
        <tr style="background: #f5f5f5;"><th style="border: 1px solid #ddd; padding: 8px;">序号</th><th style="border: 1px solid #ddd; padding: 8px;">工程分项</th><th style="border: 1px solid #ddd; padding: 8px;">内容描述</th><th style="border: 1px solid #ddd; padding: 8px;">工程量</th><th style="border: 1px solid #ddd; padding: 8px;">单价（元）</th><th style="border: 1px solid #ddd; padding: 8px;">金额（元）</th></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">1</td><td style="border: 1px solid #ddd; padding: 8px;">{{分项1名称}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{分项1描述}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{{分项1工程量}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{分项1单价}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{分项1金额}}</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">2</td><td style="border: 1px solid #ddd; padding: 8px;">{{分项2名称}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{分项2描述}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{{分项2工程量}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{分项2单价}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{分项2金额}}</td></tr>
        <tr><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">3</td><td style="border: 1px solid #ddd; padding: 8px;">{{分项3名称}}</td><td style="border: 1px solid #ddd; padding: 8px;">{{分项3描述}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: center;">{{分项3工程量}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{分项3单价}}</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right;">{{分项3金额}}</td></tr>
        <tr style="background: #f5f5f5;"><td style="border: 1px solid #ddd; padding: 8px; text-align: center;" colspan="5">合计</td><td style="border: 1px solid #ddd; padding: 8px; text-align: right; font-weight: bold;">{{合同金额}}</td></tr>
      </table>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第三章 工期与进度</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第九条 工程总工期为{{总工期}}天，自开工报告批准之日起计算。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十条 工程分阶段进度计划：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）第一阶段（第1-{{阶段1天数}}天）：完成施工准备、临时设施搭建、材料采购；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）第二阶段（第{{阶段1天数}}+1-{{阶段2天数}}天）：完成主体工程施工；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）第三阶段（第{{阶段2天数}}+1-{{阶段3天数}}天）：完成装饰装修工程；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）第四阶段（第{{阶段3天数}}+1-{{总工期}}天）：完成竣工验收、资料移交。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十一条 乙方应在每个阶段完成后3个工作日内向甲方提交阶段进度报告。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十二条 开工日期：{{开工日期}}；竣工日期：{{竣工日期}}。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第四章 工程质量与验收</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十三条 工程质量标准：符合国家现行工程质量验收规范，达到{{质量等级}}标准。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十四条 工程验收程序：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）隐蔽工程验收：乙方应在隐蔽前24小时通知甲方组织验收；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）分项工程验收：每个分项工程完成后，乙方应提交验收申请；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）竣工验收：工程全部完成后，乙方应提交竣工验收报告及相关资料。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十五条 验收不合格的，乙方应在{{整改天数}}天内完成整改，直至验收合格。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十六条 交付物包括：完整的工程实体、竣工图纸、施工资料、验收报告、使用说明书。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第五章 合同价款与支付</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十七条 工程合同价款为人民币{{合同金额}}元整，含税价，税率9%。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十八条 合同价款构成：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）直接工程费：{{直接工程费}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）间接费：{{间接费}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）利润：{{利润}}；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）税金：{{税金}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第十九条 工程款支付方式：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）合同签订后5个工作日内，甲方支付合同价款的{{预付款比例}}%作为预付款；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）按工程进度支付进度款：每月25日前，乙方提交本月完成工程量报告，甲方审核后5个工作日内支付进度款；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）工程竣工验收合格后5个工作日内，甲方支付至合同价款的95%；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）保修期满两年后5个工作日内，甲方支付剩余5%作为尾款。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十条 乙方应在收到每笔款项后5个工作日内开具相应金额的增值税专用发票。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第六章 材料与设备</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十一条 工程材料供应方式：{{材料供应方式}}。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十二条 乙方采购的材料、设备应符合以下要求：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）符合设计图纸和国家质量标准；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）具有产品合格证、质量检验报告；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）进场前应经甲方或监理单位检验合格。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十三条 甲方供应的材料、设备，乙方应妥善保管，发生丢失或损坏的，乙方应承担赔偿责任。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第七章 安全文明施工</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十四条 乙方应严格遵守国家安全生产法律法规，建立健全安全生产管理制度。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十五条 乙方应配备专职安全管理人员，定期进行安全检查，及时消除安全隐患。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十六条 施工现场发生安全事故的，乙方应立即启动应急预案，及时报告甲方和有关部门。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十七条 乙方应做到文明施工，保持施工现场整洁，减少对周边环境和居民的影响。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第八章 双方权利与义务</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十八条 甲方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）及时提供施工图纸、技术资料、现场条件等；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）指定专人负责工程对接，配合乙方进行施工协调、验收等工作；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）按时支付工程款项；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对乙方提供的施工方案、技术资料负有保密义务。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第二十九条 乙方权利与义务：</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（一）按照合同约定的工期、质量标准完成工程建设；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（二）配备具有相应资质和经验的技术人员、施工人员参与工程；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（三）及时向甲方报告工程进展情况，接受甲方监督检查；</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">（四）对甲方提供的设计图纸、技术资料负有保密义务。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第九章 违约责任</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十条 乙方逾期竣工的，每逾期一日，应向甲方支付合同价款0.3%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十一条 工程质量不符合约定的，乙方应负责返工或修复，由此产生的费用由乙方承担。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十二条 甲方逾期付款的，每逾期一日，应向乙方支付应付金额0.3%的违约金。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十三条 任何一方违反保密义务的，应向守约方支付合同价款15%的违约金。</p>
      
      <h3 style="text-align: left; border-left: 4px solid #c00000; padding-left: 12px; margin: 24px 0 12px;">第十章 争议解决与附则</h3>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十四条 双方在履行本合同过程中发生争议的，应首先通过友好协商解决。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十五条 协商不成的，任何一方均可向合同签订地有管辖权的人民法院提起诉讼。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十六条 合同签订地为深圳市南山区。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十七条 本合同自双方签字盖章之日起生效。</p>
      <p style="text-align: left; text-indent: 2em; line-height: 1.8;">第三十八条 本合同一式六份，甲方三份，乙方三份，具有同等法律效力。</p>
      
      <div style="margin-top: 48px; display: flex; justify-content: space-between;">
        <div style="width: 45%;">
          <p style="text-align: left;">甲方（盖章）：{{甲方名称}}</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：{{签订日期}}</p>
        </div>
        <div style="width: 45%;">
          <p style="text-align: left;">乙方（盖章）：{{乙方名称}}</p>
          <p style="text-align: left; margin-top: 24px;">法定代表人（签字）：____________________</p>
          <p style="text-align: left; margin-top: 24px;">签订日期：{{签订日期}}</p>
        </div>
      </div>
    </div>`,
    attachments: [],
    remark: '适用于500万以上工程项目',
    createdBy: 'admin',
    createdAt: '2025-01-15 14:00:00',
    updatedAt: '2025-04-10 09:30:00',
  },
  {
    id: '6',
    templateNo: 'TPL-20250201-0006',
    name: '保密协议模板',
    contractType: '其他',
    scopeDescription: '适用于商业合作中的保密协议签署',
    version: 'v1.0',
    status: 'disabled',
    contentMode: 'online',
    content: '<h1>保密协议</h1><p>甲方：{{甲方名称}}</p><p>乙方：{{乙方名称}}</p>',
    attachments: [],
    remark: '已停用，使用新版NDA模板',
    createdBy: 'developer',
    createdAt: '2025-02-01 10:00:00',
    updatedAt: '2025-05-01 15:00:00',
  },
  {
    id: '7',
    templateNo: 'TPL-20250210-0007',
    name: '咨询服务合同模板',
    contractType: '服务合同',
    scopeDescription: '适用于管理咨询、财务咨询、法律咨询等专业服务',
    version: 'v1.0',
    status: 'enabled',
    contentMode: 'online',
    content: '<h1>咨询服务合同</h1><p>委托方：{{甲方名称}}</p><p>咨询方：{{乙方名称}}</p>',
    attachments: [],
    remark: '',
    createdBy: 'admin',
    createdAt: '2025-02-10 11:00:00',
    updatedAt: '2025-02-10 11:00:00',
  },
  {
    id: '8',
    templateNo: 'TPL-20250301-0008',
    name: '设备维护合同模板',
    contractType: '服务合同',
    scopeDescription: '适用于生产设备、IT设备的定期维护保养服务',
    version: 'v1.2',
    status: 'enabled',
    contentMode: 'online',
    content: '<h1>设备维护合同</h1><p>甲方：{{甲方名称}}</p><p>乙方：{{乙方名称}}</p>',
    attachments: [],
    remark: '包含应急响应条款',
    createdBy: 'developer',
    createdAt: '2025-03-01 09:00:00',
    updatedAt: '2025-04-15 14:00:00',
  },
];

export async function getContractTemplateList(): Promise<ApiResponse<ContractTemplate[]>> {
  await delay(500);
  return { success: true, data: mockTemplates };
}

export async function createContractTemplate(data: Partial<ContractTemplate>): Promise<ApiResponse<ContractTemplate>> {
  await delay(600);
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
  const newItem: ContractTemplate = {
    id: Math.random().toString(36).substr(2, 9),
    templateNo: generateTemplateNo(),
    name: data.name || '',
    contractType: data.contractType || '其他',
    scopeDescription: data.scopeDescription || '',
    version: data.version || 'v1.0',
    status: data.status || 'enabled',
    contentMode: data.contentMode || 'online',
    content: data.content || '',
    contentFile: data.contentFile,
    contentFileName: data.contentFileName,
    contentFileType: data.contentFileType,
    attachments: data.attachments || [],
    remark: data.remark || '',
    createdBy: 'admin',
    createdAt: now,
    updatedAt: now,
  };
  mockTemplates.unshift(newItem);
  return { success: true, data: newItem, message: '创建成功' };
}

export async function updateContractTemplate(id: string, data: Partial<ContractTemplate>): Promise<ApiResponse<ContractTemplate>> {
  await delay(500);
  const index = mockTemplates.findIndex(t => t.id === id);
  if (index === -1) throw new Error('记录不存在');
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
  mockTemplates[index] = { ...mockTemplates[index], ...data, updatedAt: now };
  return { success: true, data: mockTemplates[index], message: '更新成功' };
}

export async function deleteContractTemplate(id: string): Promise<ApiResponse<null>> {
  await delay(400);
  const index = mockTemplates.findIndex(t => t.id === id);
  if (index !== -1) mockTemplates.splice(index, 1);
  return { success: true, data: null, message: '删除成功' };
}

export async function copyContractTemplate(id: string): Promise<ApiResponse<ContractTemplate>> {
  await delay(500);
  const source = mockTemplates.find(t => t.id === id);
  if (!source) throw new Error('源模板不存在');
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
  const newItem: ContractTemplate = {
    id: Math.random().toString(36).substr(2, 9),
    templateNo: generateTemplateNo(),
    name: source.name + '(副本)',
    contractType: source.contractType,
    scopeDescription: source.scopeDescription,
    version: 'v1.0',
    status: 'enabled',
    contentMode: source.contentMode,
    content: source.content,
    contentFile: source.contentFile,
    contentFileName: source.contentFileName,
    contentFileType: source.contentFileType,
    attachments: [...source.attachments],
    remark: source.remark,
    createdBy: 'admin',
    createdAt: now,
    updatedAt: now,
  };
  mockTemplates.unshift(newItem);
  return { success: true, data: newItem, message: '复制成功' };
}

export async function toggleContractTemplateStatus(id: string): Promise<ApiResponse<ContractTemplate>> {
  await delay(400);
  const index = mockTemplates.findIndex(t => t.id === id);
  if (index === -1) throw new Error('记录不存在');
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19);
  mockTemplates[index].status = mockTemplates[index].status === 'enabled' ? 'disabled' : 'enabled';
  mockTemplates[index].updatedAt = now;
  return { success: true, data: mockTemplates[index], message: '状态更新成功' };
}

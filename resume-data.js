window.RESUME = {
  skills: [
    { name: 'AI', kind: 'AI 工程化与知识库', description: '用 Codex 辅助多端开发，通过 AGENTS.md、Skills 和 Hooks 统一代码检查。用 Spring AI 和 RAG 搭建 LLM Wiki，飞书机器人的回答能追溯到源码和 Git 提交。也接入过 OCR、ASR 和文本生成模型。', size: 166, color: 'lime' },
    { name: 'Spring', kind: 'Java 服务与微服务', description: '用 JDK 21、Spring Boot 3 和 Spring Cloud Alibaba 搭建花猫店长的后端，拆分业务模块并隔离数据库。用 Nacos 管理配置，通过 OpenFeign 调用其他服务。', size: 154, color: 'green' },
    { name: 'Java', kind: '业务接口与并发', description: '有 8 年 Java 开发经验，使用 Spring、MyBatis 和 MyBatis-Plus 开发业务服务。在助贷平台用 CompletableFuture 并行请求第三方接口，在 parallel_query 中用 Java 21 虚拟线程执行独立的只读查询。', size: 100, color: 'warm' },
    { name: 'Redis', kind: '缓存与并发控制', description: '在助贷平台用 Redisson 分布式锁处理并发操作。批量导入电话号码时，先用布隆过滤器辅助筛查，再用 Redis List 暂存符合条件的号码，确认后分批写入 MySQL。', size: 92, color: 'rose' },
    { name: 'MySQL', kind: '数据库与分库分表', description: '使用 MySQL、Oracle 开发业务系统，优化慢 SQL、索引和表结构。用 ShardingSphere 按月拆分操作日志表，使用 Flyway 管理数据库版本迁移。也有 MongoDB 使用经验。', size: 96, color: 'blue' },
    { name: 'RabbitMQ', kind: '异步消息', description: '在影楼 ERP 中用 RabbitMQ 异步处理高峰期订单，减少请求集中到达时的压力。在 CRM 中用队列分配客资，通过 WebSocket 向员工推送到店提醒。', size: 90, color: 'warm' },
    { name: 'Nacos', kind: '服务注册与配置', description: '通过 Nacos 管理微服务的注册、发现和多环境配置。在盘古数据中台参与服务拆分、路由治理、流量控制与熔断降级。', size: 84, color: 'green' },
    { name: 'Linux', kind: '部署与运维', description: '独立搭建生产环境，用 Nginx、双端口蓝绿部署和 Shell 脚本实现零停机发布与一键回滚。了解 Docker 和 Kubernetes。', size: 86, color: 'neutral' },
    { name: '监控', kind: '指标与问题排查', description: '使用 Prometheus 和 Grafana 监控服务运行状态，结合 Actuator 做健康检查和告警。用 ELK 收集异常日志并向相关人员发送告警。', size: 82, color: 'neutral' },
    { name: 'Flutter', kind: '移动端开发', description: '独立完成牛圈的前后端开发，使用 Flutter 适配多端页面，对接 Spring Boot 接口，实现课程、资讯和社区互动功能。', size: 86, color: 'blue' },
    { name: 'Tauri', kind: 'Web 与桌面端开发', description: '用 Vue 3、Vite、Element Plus 和 Pinia 开发商家端，通过 Tauri 打包并发布 macOS 和 Windows 客户端，支持自动更新。也参与过 Electron 桌面应用开发。', size: 86, color: 'neutral' }
  ],
  projects: [
    {
      id: 'flowercat',
      title: '花猫店长宠物门店 SaaS 平台',
      shortTitle: '花猫店长 SaaS',
      cardDescription: '独立负责门店收银、库存、支付及多端上线。',
      category: 'product', label: '门店 SaaS / 独立开发', period: '2026.04 — 至今', number: '01',
      summary: '面向宠物门店和连锁商户，提供 POS 收银、商品与活体库存、寄养与美容预约、会员次卡和储值、RFM 营销及小程序商城。商户可通过 Web、桌面客户端、移动端和小程序协同经营。',
      tags: ['JDK 21', 'Spring Boot 3', 'Spring Cloud Alibaba', 'MyBatis-Plus', 'MySQL', 'Redis', 'Flyway', 'Tauri', 'Spring AI'],
      details: [
        '独立完成技术选型、微服务拆分和多库隔离设计。针对活体防超卖、多种会员权益混单结算和第三方支付异步退款，设计并发控制、幂等处理和对账补偿机制。',
        '用 Nacos 管理服务注册与配置，通过 OpenFeign 实现服务间调用。用 Spring Security 和 JWT 做身份认证，使用 Quartz 调度任务，通过 SSE 推送多端实时提醒。',
        '用 Vue 3 和 Tauri 开发商家端，负责 macOS 和 Windows 客户端打包、发布与自动更新，统筹管理后台、商家端、移动端和小程序联调。',
        '独立搭建 Linux 生产环境，通过 Nginx 和双端口蓝绿部署实现零停机发布，用 Shell 脚本支持一键回滚，用 Flyway 管理数据库迁移。',
        '将 Codex 用于架构设计、多端编码、测试和代码审查。通过 AGENTS.md 统一项目规范，编写自定义 Skills 和 Hooks，自动执行静态检查。',
        '用 Spring AI 和 RAG 搭建 LLM Wiki 代码知识库。通过 JavaParser 解析源码、Apache Lucene 建立全文索引、JGit 追溯提交，接入飞书开放平台 SDK，让机器人回答业务和技术问题并给出代码依据。'
      ]
    },
    {
      id: 'pangu',
      title: '盘古数据中台 & 衍生产品',
      shortTitle: '盘古数据中台',
      cardDescription: '50+ 微服务为累计 1.5 亿+ 用户提供服务。',
      category: 'ai', label: 'AI 应用 / 数据中台', period: '2025.04 — 2026.01', number: '02',
      summary: '盘古数据中台由 50+ 微服务组成，覆盖用户交易、内容生成和基础服务，累计支撑 1.5 亿+ 用户。旗下「爱提词」和「全能扫描王」均有千万级用户，分别面向创作者和文档处理场景。',
      tags: ['Spring Cloud Alibaba', 'Gateway', 'Redis', 'Redisson', 'RabbitMQ', 'XXL-JOB', 'Elasticsearch'],
      details: [
        '接入 OCR、ASR、文本分析和 Embedding 检索，封装模型 API 和推理流程，为爱提词实现 AI 台本生成与改写。',
        '独立调研并记录视频处理工作流，解析视频内容、提取关键帧，结合 Stable Diffusion 自动生成视频封面。',
        '迭代用户中心、内容中心、配置中心与鉴权模块，参与服务拆分、路由治理、流控和熔断降级，梳理跨服务依赖并封装公共组件与 SDK。',
        '针对爱提词开展接口调优、资源隔离和性能压测。为全能扫描王调整存储策略和异步任务，支持扫描识别、文档结构化和多格式导出。',
        '重构缓存体系，将耗时任务改为异步处理，优化存量 SQL、索引和表结构。实现发布包信息的倒排索引写入及按平台、版本查询。'
      ]
    },
    {
      id: 'xlend',
      title: 'XLEND 助贷平台',
      cardDescription: '香港市场的贷款申请、审批、放款与风控。',
      category: 'finance', label: '金融科技 / 微服务', period: '2024.04 — 2025.03', number: '03',
      summary: '面向香港的金融机构、助贷机构和个人用户。机构配置贷款产品与授信规则，平台结合申请资料、信用状况和风控结果匹配贷款方案，支持自动审批、还款管理、额度调整和逾期提醒。',
      tags: ['Spring Boot', 'Nacos', 'ShardingSphere', 'Redis', 'Redisson', 'RabbitMQ'],
      details: [
        '将电销白名单导入拆为校验和入库两步。上传 Excel 后，用布隆过滤器和 Redis 筛查电话号码，返回通过和未通过的数量，仅将满足条件的号码暂存到 Redis List。确认后分批读取，延后开启事务，用多线程批量写入 MySQL。',
        '负责机构端和用户端的申请、审批、放款功能，通过 Nacos 管理服务和配置，用 Redisson 分布式锁保障并发操作的一致性。',
        '用 CompletableFuture 并行处理多个第三方请求，减少列表接口的等待时间。用 RabbitMQ 异步推送订单状态和审批结果。',
        '使用 ShardingSphere 分库分表，重写操作日志分表规则，按月存储并随时间自动扩容。',
        '搭建 Prometheus 和 Grafana 监控，结合 Actuator 做健康检查和告警，维护 Nginx 接口代理与负载均衡。'
      ]
    },
    {
      id: 'traffic',
      title: '贷超分期平台 + 贷超流量平台',
      shortTitle: '贷超分期与流量平台',
      cardDescription: '百万级用户和订单的产品推荐与流量分发。',
      category: 'finance', label: '金融业务 / 性能优化', period: '2023.05 — 2025.03', number: '04',
      summary: '累计服务百万级用户及订单。平台根据用户行为、风控结果和商户规则推荐贷款产品。商户可筛选目标用户，查看历史报表并调整推送和申请规则。',
      tags: ['Spring Cloud Alibaba', 'OpenFeign', 'Hystrix', 'Redis', 'RabbitMQ', 'Prometheus'],
      details: [
        '排查二次开发引入的数据库高负载，优化查询和多线程处理逻辑，将原本持续约 20 分钟的 90%–100% 负载降至 20%–30%。',
        '对接 SaaS 中心和对外 API，通过 Nacos 管理服务和配置，使用 OpenFeign 与 CRM 通信，通过 Hystrix 实现服务降级。',
        '用 Redis 缓存热点用户数据，用 RabbitMQ 异步处理订单状态和通知，协助运营团队分析从注册、认证、试算到下单、放款的转化漏斗。',
        '搭建 Grafana、Prometheus 和 Actuator 监控告警，维护 Linux 服务器，通过 Nginx 反向代理和负载均衡实现后端不停机更新。'
      ]
    },
    {
      id: 'niuquan',
      title: '牛圈知识付费 APP',
      shortTitle: '牛圈知识付费',
      cardDescription: '课程、资讯、答疑与社区互动。',
      category: 'product', label: '产品研发 / 全栈开发', period: '2021.08 — 2022.02', number: '05',
      summary: '面向专业人士和学习用户的知识付费社区，提供付费课程、资讯和在线答疑，支持评论、点赞等社区互动。',
      tags: ['Flutter', 'Spring Boot', 'MyBatis', 'Redis', 'RabbitMQ'],
      details: [
        '独立完成前后端开发。使用 Flutter 适配多端页面，基于 Spring Boot 和 MyBatis 开发业务接口与管理后台。',
        '用 Redis 缓存静态配置、图片和热点数据，减少重复读取与 OSS 请求。用 RabbitMQ 异步分发点赞等互动通知。',
        '使用多线程优化报表查询。'
      ]
    },
    {
      id: 'jiuyi',
      title: '久一英语在线教育平台',
      shortTitle: '久一英语',
      cardDescription: '外教约课、订单与在线课堂对接。',
      category: 'product', label: '产品研发 / 在线教育', period: '2020.06 — 2022.02', number: '06',
      summary: '提供外教预约、教材浏览和论坛功能。学员选择老师和档期后提交约课订单，系统安排在线课堂，并推送订单状态和课程提醒。',
      tags: ['Spring Boot', 'MyBatis', 'Redis', 'JPush'],
      details: [
        '负责订单、约课和管理后台开发，对接第三方在线视频教育平台，完成从预约到上课的业务流程。',
        '用 Redis 缓存老师列表和档期，通过 JPush 推送订单和课程消息。',
        '排查短信接口的高频请求风险，通过令牌桶和时间窗口分别限制突发请求与累计发送量。'
      ]
    },
    {
      id: 'crm',
      title: '草莓卷 CRM 客资系统',
      shortTitle: '草莓卷 CRM',
      cardDescription: '影楼客资分配、到店提醒与渠道报表。',
      category: 'product', label: '企业服务 / CRM', period: '2019.08 — 2020.05', number: '07',
      summary: '面向全国年费制会员和独立部署企业，提供客资采集、分配跟踪、后台权限管理及多渠道投放报表。服务金夫人、御皇家、后古、唯一等一线影楼。',
      tags: ['Spring Cloud', 'MyBatis', 'Redis', 'RabbitMQ', 'WebSocket', 'Vue'],
      details: [
        '将到店提醒从第三方 GoEasy 接口迁移到自建的 RabbitMQ 和 Netty WebSocket 服务，降低消息推送费用。',
        '用缓存记录用户的推送连接，避免多实例、多窗口重复投递。已登记的连接失效后清除标识，允许后续新连接登记。',
        '担任开发组长，统筹任务排期和交付。用 RabbitMQ 优化客资分发与分配，优化渠道报表查询，支持多家企业独立部署。'
      ]
    },
    {
      id: 'erp',
      title: '影楼 ERP 系统',
      highlight: '需求收集与任务分配',
      cardDescription: '订单、拍摄流程、礼服、档期和人员交接。',
      category: 'product', label: '企业服务 / 项目负责人', period: '2018.10 — 2020.05', number: '08',
      summary: '为后古等大型影楼定制 CRM 与 ERP 一体化系统，覆盖客资采集、开单、拍摄、礼服管理、档期排班、人事交接和数据报表。',
      tags: ['Spring Cloud', 'MyBatis', 'Redis', 'RabbitMQ', 'WebSocket', 'ELK', 'EasyPoi'],
      details: [
        '用 Redis 缓存令牌、用户与热点数据，用 RabbitMQ 异步处理订单，缓解高峰期集中下单的压力。',
        '引入 ELK 监控异常日志并定向发送告警，使用 RabbitMQ 和 WebSocket 重构消息推送，降低运维和第三方接口费用。',
        '后期担任开发组长，负责梳理产品需求、分配开发任务、跟进缺陷修复和项目交付。'
      ]
    }
  ],
  experience: [
    {
      period: '2026.04 — 至今', company: '无界汇流电子商务科技有限公司', shortCompany: '无界汇流', accent: '#835895',
      role: '开发工程师',
      description: '独立负责花猫店长的架构设计、核心开发、多端联调及上线运维。搭建零停机发布流程，用 Codex 自动检查代码，将项目知识库接入飞书机器人。',
      tags: ['门店 SaaS', '多端交付', 'AI 工程化']
    },
    {
      period: '2025.04 — 2026.01', company: '上海折耳根信息科技有限公司', shortCompany: '折耳根信息', accent: '#238c79',
      role: 'Java 开发工程师',
      description: '负责盘古数据中台核心服务，参与 50+ 微服务的治理和性能优化。开发爱提词核心功能，优化全能扫描王的存储与异步任务，平台累计支撑 1.5 亿+ 用户。',
      tags: ['数据中台', 'AI 应用', '性能优化']
    },
    {
      period: '2022.03 — 2025.03', company: '上海珑刻得网络科技有限公司重庆分公司', shortCompany: '珑刻得网络 · 重庆', accent: '#527fb9',
      role: '高级后端研发工程师',
      description: '负责贷超流量平台架构设计、核心功能和性能优化，开发香港 XLEND 助贷平台。对接中心系统与 SaaS 平台，制定接口协议，维护架构和对接文档。',
      tags: ['金融业务', '微服务', '系统集成']
    },
    {
      period: '2020.06 — 2022.02', company: '重庆魔法小文豪科技有限公司', shortCompany: '魔法小文豪', accent: '#b57f42',
      role: '高级后端研发工程师',
      description: '负责牛圈和久一英语的后端架构与管理后台，参与 Flutter 移动端和 Electron 桌面端开发。通过缓存、异步消息和报表优化降低接口延迟与存储开销。',
      tags: ['APP 后端', 'Flutter', 'Electron']
    },
    {
      period: '2018.10 — 2020.05', company: '杭州函木科技有限公司', shortCompany: '函木科技', accent: '#b97160',
      role: '高级后端研发工程师 / 开发组长',
      description: '主导影楼 CRM 和 ERP 迭代、重构及多企业独立部署，负责服务器运维。后期承担开发组长和项目经理职责。产品覆盖国内 70% 以上一线影楼，市占率达 49%，成为阿里口碑婚纱板块合作产品。',
      tags: ['CRM / ERP', '项目管理', '团队交付']
    }
  ]
};

import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '小驴思源插件生态',
  description: '8 款全本地思源笔记插件 + 共享底座罗盘：打卡、拾遗、常用、人脉、管家、考试、闪卡、雷切。数据永远属于你。',
  head: [
    ['link', { rel: 'stylesheet', href: '/xiaolv-theme.css' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]
  ],
  themeConfig: {
    siteTitle: '小驴思源插件生态',
    logo: '/logo.svg',
    search: { provider: 'local', options: { translations: { search: { placeholder: '搜索文档' } } } },
    outline: { level: [2, 3], label: '页面导航' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: false,
    socialLinks: [{ icon: 'github', link: 'https://github.com/xiaolv-suite' }],
    sidebar: [{"text": "📖 导读与入门", "collapsed": false, "items": [{"text": "00 系列导读", "link": "/00-系列导读"}, {"text": "01 安装与获取", "link": "/01-安装与获取"}, {"text": "02 新手路线图", "link": "/02-新手路线图"}, {"text": "03 交流群与反馈", "link": "/03-交流群与社区指南"}, {"text": "📚 资源与速查中心", "link": "/资源中心"}]}, {"text": "⚡ 平台层插件", "collapsed": true, "items": [{"text": "10 雷切（切换·脉络·实验室）", "link": "/10-雷切/10.1-雷切-介绍篇"}, {"text": "10.2 上手篇", "link": "/10-雷切/10.2-雷切-上手篇"}, {"text": "10.3 功能详解", "link": "/10-雷切/10.3-雷切-功能详解"}, {"text": "10.9 FAQ", "link": "/10-雷切/10.9-雷切-FAQ"}]}, {"text": "📝 记录层插件", "collapsed": true, "items": [{"text": "20 打卡（习惯量化）", "link": "/20-打卡/20.1-打卡-介绍篇"}, {"text": "20.2 上手篇", "link": "/20-打卡/20.2-打卡-上手篇"}, {"text": "20.3 功能详解", "link": "/20-打卡/20.3-打卡-功能详解"}, {"text": "20.9 FAQ", "link": "/20-打卡/20.9-打卡-FAQ"}, {"text": "21 拾遗（剪藏阅读）", "link": "/21-拾遗/21.1-拾遗-介绍篇"}, {"text": "21.2 上手篇", "link": "/21-拾遗/21.2-拾遗-上手篇"}, {"text": "21.3 功能详解", "link": "/21-拾遗/21.3-拾遗-功能详解"}, {"text": "21.9 FAQ", "link": "/21-拾遗/21.9-拾遗-FAQ"}, {"text": "22 常用（块资产与宏）", "link": "/22-常用/22.1-常用-介绍篇"}, {"text": "22.2 上手篇", "link": "/22-常用/22.2-常用-上手篇"}, {"text": "22.3 功能详解", "link": "/22-常用/22.3-常用-功能详解"}, {"text": "22.9 FAQ", "link": "/22-常用/22.9-常用-FAQ"}]}, {"text": "🎯 领域层插件", "collapsed": true, "items": [{"text": "30 人脉（关系与地图）", "link": "/30-人脉/30.1-人脉-介绍篇"}, {"text": "30.2 上手篇", "link": "/30-人脉/30.2-人脉-上手篇"}, {"text": "30.3 功能详解", "link": "/30-人脉/30.3-人脉-功能详解"}, {"text": "30.9 FAQ", "link": "/30-人脉/30.9-人脉-FAQ"}, {"text": "31 管家（家庭档案）", "link": "/31-管家/31.1-管家-介绍篇"}, {"text": "31.2 上手篇", "link": "/31-管家/31.2-管家-上手篇"}, {"text": "31.3 功能详解", "link": "/31-管家/31.3-管家-功能详解"}, {"text": "31.9 FAQ", "link": "/31-管家/31.9-管家-FAQ"}, {"text": "32 考试（真题自测）", "link": "/32-考试/32.1-考试-介绍篇"}, {"text": "32.2 上手篇", "link": "/32-考试/32.2-考试-上手篇"}, {"text": "32.3 功能详解", "link": "/32-考试/32.3-考试-功能详解"}, {"text": "32.9 FAQ", "link": "/32-考试/32.9-考试-FAQ"}, {"text": "33 闪卡（FSRS复习）", "link": "/33-闪卡/33.1-闪卡-介绍篇"}, {"text": "33.2 上手篇", "link": "/33-闪卡/33.2-闪卡-上手篇"}, {"text": "33.3 功能详解", "link": "/33-闪卡/33.3-闪卡-功能详解"}, {"text": "33.9 FAQ", "link": "/33-闪卡/33.9-闪卡-FAQ"}]}, {"text": "🔗 共享底座与联动", "collapsed": true, "items": [{"text": "40 插件联动与共享底座", "link": "/40-插件联动指南"}, {"text": "41 AI 接入与隐私闸门", "link": "/41-AI接入指南"}, {"text": "42 快捷坞与联动场景集", "link": "/42-自动化场景集"}]}, {"text": "🚀 场景一体化方案", "collapsed": true, "items": [{"text": "50 备考一套通", "link": "/50-备考一套通"}, {"text": "51 家庭管理一套通", "link": "/51-家庭管理一套通"}, {"text": "52 写作工作流", "link": "/52-写作工作流"}]}, {"text": "📚 资源与速查", "collapsed": true, "items": [{"text": "60 选型指南", "link": "/60-选型指南"}, {"text": "61 更新日志", "link": "/61-更新日志"}, {"text": "62 快捷键速查", "link": "/62-快捷键速查"}, {"text": "63 术语表", "link": "/63-术语表"}, {"text": "64 迁移指南", "link": "/64-迁移指南"}, {"text": "65 常见问题汇总", "link": "/65-常见问题汇总"}, {"text": "66 演示中心", "link": "/66-演示中心"}, {"text": "67 对比参考", "link": "/67-对比参考"}]}]
  }
})

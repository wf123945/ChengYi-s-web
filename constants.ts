import { Work, WorkType, MaterialCategory, UpdateLog, NewsItem, Quote } from './types';

export const APP_NAME = "淇淇的果茶铺";
export const SLOGAN = "成风破浪，毅往无前。";

/**
 * 🛠️ Google Drive 链接转换工具
 * 你可以直接复制 Google Drive 的“分享链接” (Share Link) 到这里，
 * 这个函数会自动把它转换成网页可以显示的图片直链。
 * 
 * 使用方法： resolveImageLink('你的Google Drive分享链接')
 */
export const resolveImageLink = (url: string): string => {
  if (!url) return '';
  
  // 检查是否是 Google Drive 的分享链接
  if (url.includes('drive.google.com') && url.includes('/file/d/')) {
    // 提取文件 ID
    const idMatch = url.match(/\/file\/d\/([^/]+)/);
    if (idMatch && idMatch[1]) {
      // 返回直链格式
      return `https://drive.google.com/uc?export=view&id=${idMatch[1]}`;
    }
  }
  // 如果不是 Drive 链接，原样返回
  return url;
};

// Mock Data for Works
export const WORKS_DATA: Work[] = [
  {
    id: '8',
    title: '两京十五日',
    year: '2026',
    type: WorkType.DRAMA,
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/006Bf9nLgy1i8txow3ln9j323p35kb2d.jpg'),
    recommendation: '千里奔袭，生死一线，古装版“速度与激情”。',
    link: 'https://www.iqiyi.com/v_298h0nhsbe8.html?method=run_app&vfrm=pcw_album_auto'
  },
  {
    id: '3',
    title: '长安二十四计',
    year: '2025',
    type: WorkType.DRAMA,
    // 更新为用户提供的新封面
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/008B2B53ly1i93auzhajij32xq4eou0z.jpg'),
    recommendation: '暗流涌动，智计无双。一场关于长安的生死博弈。',
    link: '#'
  },
  {
    id: '7',
    title: '赴山海',
    year: '2025',
    type: WorkType.DRAMA,
    // 更新为用户提供的最新封面
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/fsh.jpg'),
    recommendation: '一人分饰三角，武侠江湖的快意恩仇。',
    link: 'https://www.iqiyi.com/v_183ik66psbc.html?method=run_app&vfrm=pcw_album_auto'
  },
  {
    id: '9',
    title: '天地剑心',
    year: '2025',
    type: WorkType.DRAMA,
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/006Bf9nLgy1i6ok5gt2ovj33dm6007ws.jpg'),
    recommendation: '诛仙世界，再续前缘，张小凡的全新篇章。',
    link: 'https://www.iqiyi.com/v_23kmgl16ojc.html?method=run_app&vfrm=pcw_album_auto'
  },
  {
    id: '5',
    title: '入戏·深度专访',
    year: '2025',
    type: WorkType.INTERVIEW,
    // 更新为用户提供的图片链接
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/ScreenShot_2026-02-13_212234_286.jpg'),
    recommendation: '听他聊戏，聊人生，感受他的通透与坚持。',
    link: 'https://www.bilibili.com/'
  },
  {
    id: '1',
    title: '莲花楼',
    year: '2023',
    type: WorkType.DRAMA,
    // 确认使用用户提供的图片链接
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/008t7g31gy1hgxph04ho9j32743ao4qr.jpg'),
    recommendation: '相夷太剑，一剑惊鸿。探案与江湖的极致浪漫。',
    link: 'https://www.iqiyi.com/v_25ltrdm1rl8.html?method=run_app&vfrm=pcw_album_auto'
  },
  {
    id: '4',
    title: '你好星期六',
    year: '2023',
    type: WorkType.VARIETY,
    // 更新为用户提供的图片链接
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/0076vyyegy1hn1aexveg5j326839c1l0.jpg'),
    recommendation: '不仅是演员，更是那个真诚可爱的成毅。',
    link: 'https://www.mgtv.com/'
  },
  {
    id: '6',
    title: '底线',
    year: '2022',
    type: WorkType.DRAMA,
    // 更新为用户提供的图片链接
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/006UTZqAgy1h6rwmnuff9j30z41qgdqp.jpg'),
    recommendation: '周亦安法官的成长之路，正义且温暖。',
    link: 'https://www.mgtv.com/'
  },
  {
    id: '2',
    title: '琉璃',
    year: '2020',
    type: WorkType.DRAMA,
    coverUrl: resolveImageLink('https://wf123945.oss-cn-qingdao.aliyuncs.com/img/ll%20shutu.jpg'),
    recommendation: '十生十世的虐恋，禹司凤是仙侠男主的巅峰。',
    link: 'https://v.youku.com/v_show/id_XNDY4MDQwMjY0MA==.html'
  }
];

// Mock Data for Materials
export const MATERIALS_DATA: MaterialCategory[] = [
  {
    id: 'm1',
    title: '剧照·写真',
    icon: '📸',
    description: '4K超清无水印，按剧集分类整理',
    driveLink: '#'
  },
  {
    id: 'm2',
    title: '采访截图·动图',
    icon: '🎥',
    description: '表情包、名场面GIF、金句截图',
    driveLink: '#'
  },
  {
    id: 'm3',
    title: '安利文案·台词',
    icon: '📝',
    description: '发帖专用小作文、经典台词合集',
    driveLink: '#'
  },
  {
    id: 'm4',
    title: '应援活动记录',
    icon: '🎂',
    description: '线下大屏、公益证书、生日会记录',
    driveLink: '#'
  }
];

export const UPDATE_LOGS: UpdateLog[] = [
  { id: 'l1', date: '2026-02-10', content: '更新《两京十五日》杀青剧照' },
  { id: 'l2', date: '2025-12-16', content: '新增《长安二十四计》追剧团＆扫楼饭拍图频' },
  { id: 'l3', date: '2025-10-31', content: '新增《天地剑心》微博&抖音追剧团饭拍图频' }
];

export const LATEST_NEWS: NewsItem[] = [
  { 
    id: 'n1', 
    date: '02-10', 
    title: '《两京十五日》杀青，成毅饰演朱瞻基，以细腻演技诠释角色成长，剧组匠心打磨，实景搭建与服化道考究，尽显历史质感。', 
    tag: '新剧' 
  },
  { 
    id: 'n2', 
    date: '02-08', 
    title: '成毅主演的古装悬疑剧《长安二十四计》在收官后实现了热度与口碑的长尾效应，全网累计曝光达119.25亿。', 
    tag: '新剧' 
  },
  { 
    id: 'n3', 
    date: '02-05', 
    title: '成毅主演的《赴山海》再传佳绩，以17.46亿全网有效播放量延续着作品的强劲势头，该剧已斩获“年度最具商业价值影视IP”荣誉。', 
    tag: '战报' 
  }
];

export const EASTER_EGG_QUOTES: Quote[] = [
  { text: "有些路，只能一个人走。", source: "《莲花楼》李莲花" },
  { text: "我做事，从来不求任何人明白。", source: "《琉璃》禹司凤" },
  { text: "演员这个职业，就是要耐得住寂寞。", source: "成毅访谈" },
  { text: "只要努力，就会有收获，时间会证明一切。", source: "成毅" },
  { text: "愿你在这个世界，依然能保持一份纯真。", source: "《沉香如屑》应渊" }
];
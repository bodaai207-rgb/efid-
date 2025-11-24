import { Team, MarketingItem, ResourceItem, Poll } from './types';

export const TEAMS_DATA: Team[] = [
  {
    id: 't1',
    name: 'فريق إسلام خالد',
    leaderName: 'إسلام خالد',
    topPerformer: {
      id: 's1',
      name: 'كريم محمود',
      salesVolume: 45,
      image: 'https://picsum.photos/id/1005/200/200'
    }
  },
  {
    id: 't2',
    name: 'فريق أحمد سمير',
    leaderName: 'أحمد سمير',
    topPerformer: {
      id: 's2',
      name: 'منى الشاذلي',
      salesVolume: 38,
      image: 'https://picsum.photos/id/1011/200/200'
    }
  },
  {
    id: 't3',
    name: 'فريق سيف رضوان',
    leaderName: 'سيف رضوان',
    topPerformer: {
      id: 's3',
      name: 'خالد يوسف',
      salesVolume: 42,
      image: 'https://picsum.photos/id/1027/200/200'
    }
  }
];

export const MARKETING_FEEDS: MarketingItem[] = [
  {
    id: 'm1',
    title: 'إطلاق مشروع Sky View',
    type: 'VIDEO',
    thumbnailUrl: 'https://picsum.photos/id/10/800/600',
    date: 'منذ ساعتين',
    description: 'فيديو تشويقي للمرحلة الأولى من المشروع الجديد في التجمع.'
  },
  {
    id: 'm2',
    title: 'تصميمات السوشيال ميديا - فبراير',
    type: 'IMAGE',
    thumbnailUrl: 'https://picsum.photos/id/12/800/600',
    date: 'منذ 5 ساعات',
    description: 'حزمة تصميمات قابلة للتعديل لفريق المبيعات.'
  },
  {
    id: 'm3',
    title: 'جولة داخل المقر الجديد',
    type: 'VIDEO',
    thumbnailUrl: 'https://picsum.photos/id/20/800/600',
    date: 'أمس',
    description: 'تغطية حصرية لافتتاح الفرع الإداري الجديد.'
  },
  {
    id: 'm4',
    title: 'بروشور الفيلات',
    type: 'IMAGE',
    thumbnailUrl: 'https://picsum.photos/id/28/800/600',
    date: 'أمس',
    description: 'التصميم النهائي لبروشور فيلات منطقة الكورنيش.'
  }
];

export const MOCK_RESOURCES: ResourceItem[] = [
  { id: 'r1', title: 'دليل المبيعات 2025', type: 'PDF', url: '#', size: '2.4 MB' },
  { id: 'r2', title: 'عقد بيع ابتدائي - نموذج', type: 'DOC', url: '#', size: '150 KB' },
  { id: 'r3', title: 'خريطة المشروعات', type: 'IMAGE', url: '#', size: '5.1 MB' },
];

export const INITIAL_POLL: Poll = {
  id: 'p1',
  question: 'ما هو المشروع الأنسب للتركيز عليه في حملة رمضان؟',
  totalVotes: 120,
  options: [
    { id: 'o1', text: 'مشروع الساحل الشمالي', votes: 65 },
    { id: 'o2', text: 'كمبوند التجمع', votes: 35 },
    { id: 'o3', text: 'المول الإداري', votes: 20 },
  ]
};

export interface GalleryVideoItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  src: string;
  mediaType?: 'video' | 'image';
}

export const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: 'galvid1',
    number: '01',
    title: 'Publication Showcase',
    subtitle: 'Kwality Publications • Educational Highlights',
    duration: '01:53',
    src: '/assets/gallery/galvid1.mp4',
    mediaType: 'video',
  },
  {
    id: 'galvid2',
    number: '02',
    title: 'Book & Learning Glimpse',
    subtitle: 'School Books • Nursery to Class 8',
    duration: '00:43',
    src: '/assets/gallery/galvid2.mp4',
    mediaType: 'video',
  },
  {
    id: 'galvid3',
    number: '03',
    title: 'Inside Our Editions',
    subtitle: 'Engaging Academic Content & Design',
    duration: '01:31',
    src: '/assets/gallery/galvid3.mp4',
    mediaType: 'video',
  },
  {
    id: 'galvid4',
    number: '04',
    title: 'Complete School Solution',
    subtitle: 'Print Books + Digital Learning Ecosystem',
    duration: '01:27',
    src: '/assets/gallery/galvid4.mp4',
    mediaType: 'video',
  },
];

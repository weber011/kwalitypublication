export interface ReviewScreenshot {
  id: string;
  source: 'Google Reviews' | 'Justdial Reviews';
  image: string;
  alt: string;
  caption: string;
}

/**
 * Genuine customer review screenshots supplied in the project folder.
 * Per authenticity rules, no customer names, ratings, or quotes are fabricated.
 */
export const REVIEW_SCREENSHOTS: ReviewScreenshot[] = [
  {
    id: 'google-review-1',
    source: 'Google Reviews',
    image: '/assets/reviews/gr1.jpeg',
    alt: 'Genuine Google Review screenshot for Kwality Publications (1 of 4)',
    caption: 'Customer feedback shared on Google Reviews',
  },
  {
    id: 'google-review-2',
    source: 'Google Reviews',
    image: '/assets/reviews/gr2.jpeg',
    alt: 'Genuine Google Review screenshot for Kwality Publications (2 of 4)',
    caption: 'Customer feedback shared on Google Reviews',
  },
  {
    id: 'google-review-3',
    source: 'Google Reviews',
    image: '/assets/reviews/gr3.jpeg',
    alt: 'Genuine Google Review screenshot for Kwality Publications (3 of 4)',
    caption: 'Customer feedback shared on Google Reviews',
  },
  {
    id: 'google-review-4',
    source: 'Google Reviews',
    image: '/assets/reviews/gr4.jpeg',
    alt: 'Genuine Google Review screenshot for Kwality Publications (4 of 4)',
    caption: 'Customer feedback shared on Google Reviews',
  },
  {
    id: 'justdial-review-1',
    source: 'Justdial Reviews',
    image: '/assets/reviews/justdial.jpeg',
    alt: 'Genuine Justdial listing and ratings summary screenshot for Kwality Publications',
    caption: 'Verified Justdial rating summary for Kwality Publications, Meerut',
  },
];

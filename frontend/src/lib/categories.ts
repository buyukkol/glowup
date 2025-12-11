export const CATEGORIES = ['General', 'Tech', 'Life', 'Announcements'] as const;

export type Category = (typeof CATEGORIES)[number];

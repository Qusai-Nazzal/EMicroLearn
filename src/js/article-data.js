export const articles = [
  {
    id: 'sample-article-1',
    category: 'Learning',
    title: {
      en: 'Sample Article 1',
      ar: 'ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ 1',
    },
    excerpt: {
      en: 'Demonstration article excerpt pending approved content.',
      ar: 'ظ…ظ‚طھط·ظپ ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ ط¨ط§ظ†طھط¸ط§ط± ظ…ط­طھظˆظ‰ ظ…ط¹طھظ…ط¯.',
    },
    author: null,
    date: null,
    content: {
      en: [
        { type: 'h2', text: 'Sample heading' },
        { type: 'p', text: 'Demonstration article content pending approved publication.' },
        { type: 'ul', items: ['Demonstration list item 1', 'Demonstration list item 2'] },
      ],
      ar: [
        { type: 'h2', text: 'ط¹ظ†ظˆط§ظ† طھظˆط¶ظٹط­ظٹ' },
        { type: 'p', text: 'ظ…ط­طھظˆظ‰ ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ ط¨ط§ظ†طھط¸ط§ط± ظ†ط´ط± ظ…ط¹طھظ…ط¯.' },
        { type: 'ul', items: ['ط¹ظ†طµط± ظ‚ط§ط¦ظ…ط© طھظˆط¶ظٹط­ظٹ 1', 'ط¹ظ†طµط± ظ‚ط§ط¦ظ…ط© طھظˆط¶ظٹط­ظٹ 2'] },
      ],
    },
  },
  {
    id: 'sample-article-2',
    category: 'Resources',
    title: {
      en: 'Sample Article 2',
      ar: 'ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ 2',
    },
    excerpt: {
      en: 'Demonstration article excerpt pending approved content.',
      ar: 'ظ…ظ‚طھط·ظپ ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ ط¨ط§ظ†طھط¸ط§ط± ظ…ط­طھظˆظ‰ ظ…ط¹طھظ…ط¯.',
    },
    author: null,
    date: null,
    content: {
      en: [
        { type: 'h2', text: 'Sample heading' },
        { type: 'p', text: 'Demonstration article content pending approved publication.' },
      ],
      ar: [
        { type: 'h2', text: 'ط¹ظ†ظˆط§ظ† طھظˆط¶ظٹط­ظٹ' },
        { type: 'p', text: 'ظ…ط­طھظˆظ‰ ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ ط¨ط§ظ†طھط¸ط§ط± ظ†ط´ط± ظ…ط¹طھظ…ط¯.' },
      ],
    },
  },
  {
    id: 'sample-article-3',
    category: 'Technology',
    title: {
      en: 'Sample Article 3',
      ar: 'ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ 3',
    },
    excerpt: {
      en: 'Demonstration article excerpt pending approved content.',
      ar: 'ظ…ظ‚طھط·ظپ ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ ط¨ط§ظ†طھط¸ط§ط± ظ…ط­طھظˆظ‰ ظ…ط¹طھظ…ط¯.',
    },
    author: null,
    date: null,
    content: {
      en: [
        { type: 'h2', text: 'Sample heading' },
        { type: 'p', text: 'Demonstration article content pending approved publication.' },
      ],
      ar: [
        { type: 'h2', text: 'ط¹ظ†ظˆط§ظ† طھظˆط¶ظٹط­ظٹ' },
        { type: 'p', text: 'ظ…ط­طھظˆظ‰ ظ…ظ‚ط§ظ„ طھظˆط¶ظٹط­ظٹ ط¨ط§ظ†طھط¸ط§ط± ظ†ط´ط± ظ…ط¹طھظ…ط¯.' },
      ],
    },
  },
];

export function getArticle(id) {
  return articles.find((article) => article.id === id) || articles[0];
}

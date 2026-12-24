import type { Post } from './markdown';

// Every post in src/blog, newest first.
const files = import.meta.glob<Post>('../blog/*.md', { eager: true, import: 'default' });

export default Object.values(files).sort((a, b) => b.date.localeCompare(a.date));

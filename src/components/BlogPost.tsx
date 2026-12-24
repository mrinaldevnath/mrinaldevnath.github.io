import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import type { Post } from '../data/markdown';

const BlogPost: React.FC<{ post: Post }> = ({ post }) => {
  useEffect(() => {
    document.title = `${post.title} - Mrinal Devnath`;
  }, [post]);

  return (
    <div className="mx-auto max-w-4xl px-5 pb-8 pt-28 sm:px-8">
      <a
        href="/#blog"
        className="group mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-4 py-2 font-medium text-indigo-600 shadow-sm backdrop-blur-sm transition-all hover:text-indigo-800 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50 dark:text-indigo-400 dark:hover:text-indigo-300"
      >
        <ArrowLeft size={18} className="mr-2 transition-transform group-hover:-translate-x-1" />
        Back to Blog
      </a>
      <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-5xl md:leading-[1.1]">
        {post.title}
      </h1>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <span className="pill">
          <Calendar size={14} />
          <time dateTime={post.date}>{post.dateText}</time>
        </span>
        <span className="pill">
          <Clock size={14} />
          {post.minutes} min read
        </span>
      </div>
      <article className="card post mt-9 px-5 py-7 sm:px-9 md:px-14 md:py-12" dangerouslySetInnerHTML={{ __html: post.html }} />
    </div>
  );
};

export default BlogPost;

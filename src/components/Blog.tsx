import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import Section from './Section';
import posts from '../data/posts';

const Blog: React.FC = () => {
  if (!posts.length) return null;

  return (
    <Section id="blog" title="Blog">
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <a href={`/blog/${post.slug}/`} className="card card-hover group flex flex-col overflow-hidden md:flex-row">
              <img
                src={post.cover}
                alt=""
                width={1200}
                height={630}
                loading="lazy"
                className="aspect-[1200/630] w-full object-cover md:aspect-auto md:w-[22rem] md:shrink-0 lg:w-[28rem]"
              />
              <div className="flex flex-col items-start p-6 md:p-8">
                <span className="pill mb-4">
                  <Calendar size={14} />
                  {post.dateText}
                </span>
                <h3 className="text-balance text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
                  {post.title}
                </h3>
                <p className="mb-5 mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{post.summary}</p>
                <span className="link mt-auto inline-flex items-center gap-2">
                  Read post
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Blog;

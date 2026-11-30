import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/data/blog";
import { siteImages } from "@/data/images";
import { BookOpen, Clock, Calendar, ArrowRight, User } from "lucide-react";
import styles from "./Blog.module.css";

export const metadata: Metadata = {
  title: "High-Altitude Medical & Preparation Journals",
  description:
    "Field-tested trekking advice for Nepal: best time to trek, high-altitude sickness (AMS) acclimatization science, and sub-zero packing lists by Everest summiteers.",
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
};

export default function BlogPage() {
  return (
    <div className={styles.blogPage}>
      {/* Header Banner */}
      <section className={styles.headerSection}>
        <div className="site-container">
          <div className={styles.headerBlock}>
            <div className="eyebrow">
              <BookOpen size={14} />
              <span>TRAIL INTELLIGENCE & FIELD GUIDES</span>
            </div>
            <h1 className={styles.pageTitle}>High-Altitude Preparation Journals</h1>
            <p className={styles.pageLead}>
              Written by Everest summiteers, high-altitude expedition medics, and veteran Sherpa guides. Real science, meteorological analysis, and zero commercial fluff.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className={styles.articlesSection}>
        <div className="site-container">
          <div className={styles.articlesGrid}>
            {blogPosts.map((post) => {
              const img = siteImages[post.imageKey] || siteImages.heroMountain;
              return (
                <article key={post.slug} className={styles.postCard} data-cursor="Read">
                  <Link href={`/blog/${post.slug}`} className={styles.postLink}>
                    <div className={styles.imageWrap}>
                      <Image
                        src={img.url}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={styles.postImg}
                      />
                      <span className={styles.categoryBadge}>{post.category}</span>
                    </div>

                    <div className={styles.postContent}>
                      <div className={styles.postMetaTop}>
                        <span className={styles.metaItem}>
                          <Calendar size={13} /> {post.date}
                        </span>
                        <span>•</span>
                        <span className={styles.metaItem}>
                          <Clock size={13} /> {post.readTime}
                        </span>
                      </div>

                      <h2 className={styles.postTitle}>{post.title}</h2>
                      <p className={styles.postExcerpt}>{post.excerpt}</p>

                      <div className={styles.authorRow}>
                        <div className={styles.authorInfo}>
                          <strong className={styles.authorName}>{post.author.name}</strong>
                          <span className={styles.authorRole}>{post.author.role}</span>
                        </div>
                        <ArrowRight size={18} className={styles.readMoreArrow} />
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

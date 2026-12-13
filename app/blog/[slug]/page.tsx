import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { siteImages } from "@/data/images";
import { siteConfig } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { Clock, Calendar, ArrowLeft, ArrowRight, Share2, Compass, BookOpen } from "lucide-react";
import styles from "./ArticleDetail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const img = siteImages[post.imageKey] || siteImages.heroMountain;
  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: canonicalUrl,
      type: "article",
      publishedTime: "2026-10-12T00:00:00.000Z",
      authors: [post.author.name],
      images: [
        {
          url: img.url,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: [img.url],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const img = siteImages[post.imageKey] || siteImages.heroMountain;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: img.url,
    datePublished: "2026-10-12T00:00:00Z",
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/brand/himal-yatra-logo.png`,
      },
    },
  };

  return (
    <article className={styles.articlePage}>
      <JsonLd data={articleSchema} />

      {/* Article Header */}
      <header className={styles.articleHeader}>
        <div className="site-container-narrow">
          <Link href="/blog" className={styles.backLink}>
            <ArrowLeft size={16} />
            <span>Back to Field Journals</span>
          </Link>

          <span className={styles.categoryBadge}>{post.category}</span>
          <h1 className={styles.articleTitle}>{post.title}</h1>
          <p className={styles.articleSubtitle}>"{post.subtitle}"</p>

          <div className={styles.metaRow}>
            <div className={styles.authorGroup}>
              <div className={styles.avatarPlaceholder}>
                <BookOpen size={16} />
              </div>
              <div>
                <strong className={styles.authorName}>{post.author.name}</strong>
                <span className={styles.authorRole}>{post.author.role}</span>
              </div>
            </div>

            <div className={styles.dateGroup}>
              <span>
                <Calendar size={14} /> {post.date}
              </span>
              <span>•</span>
              <span>
                <Clock size={14} /> {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="site-container-narrow">
        <div className={styles.heroImageFrame}>
          <Image
            src={img.url}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 760px"
            className={styles.heroImg}
          />
        </div>
        <p className={styles.imgCaption}>{img.caption || img.alt}</p>
      </div>

      {/* Article Body Content */}
      <div className="site-container-narrow">
        <div className={styles.proseContainer}>
          <div
            className={styles.proseBody}
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/\n### (.*)/g, "<h3>$1</h3>")
                .replace(/\n## (.*)/g, "<h2>$1</h2>")
                .replace(/\n> (.*)/g, "<blockquote>$1</blockquote>")
                .replace(/\n\n/g, "<p>")
                .replace(/\n- (.*)/g, "<li>$1</li>"),
            }}
          />

          {/* Author Sign-off Footer */}
          <div className={styles.articleSignoff}>
            <div className={styles.signoffAuthor}>
              <h3 className={styles.signoffTitle}>About the Author: {post.author.name}</h3>
              <p className={styles.signoffBio}>
                {post.author.role} with Himal Yatra. Leading high-altitude alpine ascents, altitude sickness research, and ethical mountain education in the Nepal Himalayas.
              </p>
            </div>

            <div className={styles.signoffCta}>
              <Link href="/destinations" className="btn-primary">
                <span>View Recommended Routes</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

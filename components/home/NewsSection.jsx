import React from "react";
import SectionLayout from "../shared/SectionLayout";
import CardMotion from "../motion/CardMotion";
import { bitter } from "@/lib/fonts";
import ScondayButton from "../shared/ScondayButton";
import GetAllPostData from "@/lib/GetAllPostData";
import Link from "next/link";
import Image from "next/image";
import { getPublishedBlogsWithStatic } from "@/components/static-blogs/blogs/staticBlogs";

const NewsSection = async () => {
  const blogPostData = await GetAllPostData(1, 3);
  const publishedBlogs = getPublishedBlogsWithStatic(blogPostData).slice(0, 3);

  const postDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  };

  const renderBlogPosts = () => {
    return publishedBlogs.map((blog) => {
      const imageUrl = blog.featuredImage?.image?.url;
      const isLocalImage = typeof imageUrl === "string" && imageUrl.startsWith("/");

      return (
        <Link
          href={`/blog/${blog.slug}`}
          key={blog.slug}
          className="group block overflow-hidden bg-white shadow-sm transition-shadow hover:shadow-md"
        >
          <article className="flex h-full flex-col">
            <div className="relative aspect-[1000/510] w-full bg-white overflow-hidden">
              {imageUrl ? (
                isLocalImage ? (
                  <Image
                    src={imageUrl}
                    alt={blog.featuredImage?.altText || blog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <img
                    src={imageUrl}
                    alt={blog.featuredImage?.altText || blog.title}
                    loading="lazy"
                    decoding="async"
                    width={500}
                    height={255}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                )
              ) : null}
            </div>
            <div className="p-3 text-left">
              <h3 className="text-default-700 text-lg font-bold line-clamp-1">
                {blog.title}
              </h3>
              <p className="text-default-500 text-sm mt-1">
                {postDate(blog.createdAt)}
              </p>
            </div>
          </article>
        </Link>
      );
    });
  };

  return (
    <SectionLayout bg="bg-slate-50">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <CardMotion
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 1.1 },
            }}
            initial={{ opacity: 0, y: 100 }}
          >
            <div>
              <h2
                className={`text-stone-950 font-bold text-3xl md:text-5xl mt-5 mb-4 text-center md:text-left ${bitter.className}`}
              >
                Blogs
              </h2>
            </div>
          </CardMotion>
          <CardMotion
            whileInView={{
              opacity: 1,
              y: 0,
              transition: { duration: 1.1 },
            }}
            initial={{ opacity: 0, y: 100 }}
          >
            <div className="hidden md:flex justify-end">
              <ScondayButton
                title="View All"
                ariaLabel="View all Trip Law blog posts"
                link="/blog"
                style="bg-[#1B2639] text-white"
                radius="none"
              />
            </div>
          </CardMotion>
        </div>
        <CardMotion
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 1.1 },
          }}
          initial={{ opacity: 0, y: 100 }}
        >
          <div className="gap-4 grid grid-cols-1 sm:grid-cols-3 mt-4 md:mt-12">
            {renderBlogPosts()}
          </div>
        </CardMotion>
        <CardMotion
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 1.1 },
          }}
          initial={{ opacity: 0, y: 100 }}
        >
          <div className="flex justify-center md:hidden mt-12">
            <ScondayButton
              title="View All"
              ariaLabel="View all Trip Law blog posts"
              link="/blog"
              style="bg-[#1B2639] text-white"
              radius="none"
            />
          </div>
        </CardMotion>
      </div>
    </SectionLayout>
  );
};

export default NewsSection;

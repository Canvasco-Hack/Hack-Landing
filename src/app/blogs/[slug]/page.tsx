import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { blogs } from "@/lib/data/blogs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMeta, articleLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
    return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata(
    props: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
    const { slug } = await props.params;
    const blog = blogs.find((b) => b.slug === slug);
    if (!blog) return buildMeta({ title: "Blog", path: "/blogs" });
    return buildMeta({
        title: blog.title,
        description: blog.excerpt,
        path: `/blogs/${blog.slug}`,
    });
}

export default async function BlogPost(props: { params: Promise<{ slug: string }> }) {
    const { slug } = await props.params;
    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) {
        notFound();
    }

    const path = `/blogs/${blog.slug}`;

    return (
        <main className="min-h-screen bg-black text-white px-6 py-32 relative">
            <JsonLd
                data={articleLd({
                    title: blog.title,
                    description: blog.excerpt,
                    author: blog.author,
                    datePublished: blog.date,
                    path,
                    image: blog.image,
                })}
            />
            <JsonLd
                data={breadcrumbLd([
                    { name: "Home", path: "/" },
                    { name: "Blogs", path: "/blogs" },
                    { name: blog.title, path },
                ])}
            />
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/blogs"
                    className="mb-10 text-orange-400 hover:text-orange-500 inline-flex items-center gap-2 group"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Knowledge Hub
                </Link>

                <div className="mb-12">
                    <span className="px-4 py-1.5 bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold rounded-full uppercase tracking-widest mb-6 inline-block">
                        {blog.category}
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                        {blog.title}
                    </h1>

                    <div className="flex items-center gap-4 py-8 border-y border-white/10 mb-12 relative overflow-hidden">
                        <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center border-2 border-orange-400 p-2 shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                            <Image
                                src={blog.authorLogo || "/images/Sponsors/osenSponsor.png"}
                                alt={`${blog.author} Logo`}
                                width={40}
                                height={40}
                                className="object-contain"
                            />
                        </div>
                        <div>
                            <p className="font-bold text-xl text-white">By {blog.author}</p>
                            <p className="text-sm text-gray-400 uppercase tracking-wider">{blog.authorTitle}</p>
                        </div>
                        <div className="ml-auto text-right hidden md:block">
                            <p className="text-sm text-gray-500">{blog.date}</p>
                        </div>
                    </div>

                    <div className="relative w-full h-[300px] md:h-[500px] rounded-3xl overflow-hidden mb-16 shadow-[0_30px_60px_-15px_rgba(249,115,22,0.2)]">
                        <Image
                            src={blog.image}
                            alt={blog.title}
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                    </div>

                    {blog.content}
                </div>
            </div>
        </main>
    );
}

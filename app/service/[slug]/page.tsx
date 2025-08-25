import { servicePosts } from "@/data/service";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

interface Params {
    slug: string;
}

export default function ServicePage({ params }: { params: Params }) {
    const post = servicePosts.find(post => post.slug === params.slug);

    if (!post) {
        return <div className="text-center py-20">Post not found</div>;
    }

    // Split title into parts if needed
    const titleParts = post.title.split(" "); // Adjust splitting logic based on your needs

    return (
        <div className="h-screen flex flex-col lg:flex-row lg:items-center">
            <div className="lg:w-2/4 px-36 py-32">
                <h1 className="text-6xl font-bold mb-6">
                    {titleParts.map((part, index) => (
                        <span
                            key={index}
                            className={index % 2 === 0 ? "text-black" : "text-[#0a21c0]"}
                        >
                            {part}{" "}
                        </span>
                    ))}
                </h1>
                <p className="font-medium text-lg mb-8">{post.content}</p>
                <Link href="/#service" legacyBehavior>
                    <a className="text-white inline-block bg-[#0a21c0] py-5 px-8 rounded-lg
                        transform transition-transform duration-500 hover:scale-110">Return to home page</a>
                </Link>
            </div>
            <div className="lg:w-2/4 relative flex justify-center items-center">
                <div className="w-full max-w-md lg:max-w-lg">
                    <Image
                        src={post.img!}
                        alt={post.title}
                        className="rounded-md border-4 shadow-lg"
                        width={600}
                        height={400}
                        unoptimized
                    />
                </div>
            </div>
        </div>
    );
}
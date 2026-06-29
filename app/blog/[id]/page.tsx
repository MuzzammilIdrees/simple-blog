import Link from "next/link";
import { blogs } from "../../../lib/data";

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  
  const resolvedParams = await params;
  const currentId = resolvedParams.id;
  
  const blog = blogs.find((b) => b.id === currentId);

  if (!blog) {
    return <h1 className="p-10 text-4xl font-bold">Blog not found!</h1>;
  }

  return (
    <main className="p-10">
      <Link 
        href="/" 
        className="font-bold mb-10 inline-block text-blue-600 hover:text-blue-800 underline"
      >
        {"<- Go Back Home"}
      </Link>

      <div className="border-4 border-black p-10 bg-white">
        <h1 className="text-5xl font-bold mb-6 text-black">{blog.title}</h1>
        <p className="text-2xl leading-relaxed text-black">
          {blog.content}
        </p>
      </div>

    </main>
  );
}
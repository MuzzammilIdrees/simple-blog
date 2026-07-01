import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const currentId = resolvedParams.id;
  
  const response = await fetch(`https://dummyjson.com/posts/${currentId}`);

  if (!response.ok) {
    notFound();
  }

  const blog = await response.json();

  return (
    <main className="p-10">
      
      <Link 
        href="/" 
        className="font-bold mb-10 inline-block text-blue-600 underline text-xl"
      >
        {"<- Go Back Home"}
      </Link>

      <div className="border-4 border-black p-10 bg-white">
        <h1 className="text-5xl font-bold mb-6 text-black">{blog.title}</h1>
        <p className="text-2xl leading-relaxed text-black">
          {blog.body}
        </p>
      </div>

    </main>
  );
}
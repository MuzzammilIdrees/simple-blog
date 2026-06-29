import Link from "next/link";
import { blogs } from "../lib/data";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-10 text-black">My Home Page</h1>
      
      {blogs.map((blog) => (
        
        <div key={blog.id} className="border-4 border-black p-6 mb-12">
          
          <h2 className="text-3xl font-bold text-black">{blog.title}</h2>
          <p className="text-xl mt-4 mb-6 text-black">{blog.summary}</p>
          <Link 
            href={`/blog/${blog.id}`} 
            className="font-bold underline cursor-pointer text-blue-600 hover:text-blue-800"
          >
            Read More -{">"}
          </Link>

        </div>

      ))}

    </main>
  );
}
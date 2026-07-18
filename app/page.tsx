import Link from "next/link";
import { sql } from "../lib/neon";
// 1. Import revalidatePath. This is a Next.js magic trick that refreshes the page!
import { revalidatePath } from "next/cache";

export default async function Home() {
  const blogs = await sql`SELECT * FROM blogs ORDER BY created_at DESC`;

  // 2. The Delete Action
  async function deleteBlog(formData: FormData) {
    "use server";
    
    // Grab the hidden ID from the form
    const id = formData.get("id");

    // Tell Neon to permanently delete the blog with this exact ID
    await sql`DELETE FROM blogs WHERE id = ${id}`;

    // Refresh the home page so the deleted blog disappears instantly
    revalidatePath("/");
  }

  return (
    <main className="p-10">
      <h1 className="text-5xl font-bold mb-10 text-black">My Personal Blogs</h1>
      
      <Link href="/create" className="border-4 border-black p-4 font-bold bg-yellow-200 mb-10 inline-block text-xl cursor-pointer">
        + Write a New Blog
      </Link>

      <div>
        {blogs.length === 0 ? (
          <p className="text-2xl font-bold border-4 border-black p-6 bg-white">No blogs yet! Go write one.</p>
        ) : (
          blogs.map((blog) => (
            <div key={blog.id} className="border-4 border-black p-6 mb-10 bg-white">
              <h2 className="text-3xl font-bold text-black mb-4">{blog.title}</h2>
              <p className="text-xl text-black mb-6">{blog.content}</p>
              
              <div className="flex gap-4 border-t-4 border-black pt-4 mt-4">
                <Link href={`/edit/${blog.id}`} className="font-bold text-blue-600 underline text-xl cursor-pointer">
  Edit
</Link>
                
                {/* 3. The Working Delete Button */}
                {/* We wrap the button in a form so it can securely talk to the server */}
                <form action={deleteBlog}>
                  {/* This hidden input secretly passes the blog's ID to our delete function */}
                  <input type="hidden" name="id" value={blog.id} />
                  <button type="submit" className="font-bold text-red-600 underline text-xl cursor-pointer">
                    Delete
                  </button>
                </form>

              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
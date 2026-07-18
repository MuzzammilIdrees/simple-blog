import Link from "next/link";
import { redirect } from "next/navigation";
// Jump up two folders, and no .ts at the end!
import { sql } from "../../lib/neon";

export default function CreateBlogPage() {
  
  async function createBlog(formData: FormData) {
    "use server"; 

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    try {
      await sql`
        INSERT INTO blogs (title, content) 
        VALUES (${title}, ${content})
      `;
      console.log("SUCCESS: Blog saved to Neon!"); 
    } catch (error) {
      console.error("DATABASE ERROR:", error);
      throw new Error("Failed to save to the database.");
    }

    redirect("/");
  }

  return (
    <main className="p-10">
      <Link href="/" className="font-bold mb-10 inline-block text-blue-600 underline text-xl">
        {"<- Go Back Home"}
      </Link>

      <h1 className="text-5xl font-bold mb-10 text-black">Write a New Blog</h1>

      <form action={createBlog} className="border-4 border-black p-10 bg-white flex flex-col gap-6">
        <div>
          <label className="text-2xl font-bold text-black block mb-2">Blog Title:</label>
          <input type="text" name="title" required className="border-4 border-black p-4 text-xl w-full" />
        </div>

        <div>
          <label className="text-2xl font-bold text-black block mb-2">Blog Content:</label>
          <textarea name="content" required rows={5} className="border-4 border-black p-4 text-xl w-full" />
        </div>

        <button type="submit" className="border-4 border-black p-4 text-2xl font-bold bg-yellow-200 cursor-pointer mt-4">
          Save to Neon Database!
        </button>
      </form>
    </main>
  );
}
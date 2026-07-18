import Link from "next/link";
import { redirect } from "next/navigation";
// Jump up 3 folders to find lib!
import { sql } from "../../../lib/neon";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Grab the ID from the URL (Next.js 15 requires awaiting params)
  const resolvedParams = await params;
  const currentId = resolvedParams.id;

  // 2. Fetch the specific blog's current data from Neon
  const data = await sql`SELECT * FROM blogs WHERE id = ${currentId}`;
  const blog = data[0]; // Grab the first (and only) result

  // If someone types a bad ID, show an error
  if (!blog) {
    return <h1 className="p-10 text-4xl font-bold">Blog not found!</h1>;
  }

  // 3. The Server Action to Update
  async function updateBlog(formData: FormData) {
    "use server"; 

    const newTitle = formData.get("title") as string;
    const newContent = formData.get("content") as string;

    // Use the SQL UPDATE command to overwrite the old text
    await sql`
      UPDATE blogs 
      SET title = ${newTitle}, content = ${newContent} 
      WHERE id = ${currentId}
    `;

    redirect("/");
  }

  // 4. The Chunky UI (Pre-filled with defaultValue!)
  return (
    <main className="p-10">
      <Link href="/" className="font-bold mb-10 inline-block text-blue-600 underline text-xl">
        {"<- Go Back Home"}
      </Link>

      <h1 className="text-5xl font-bold mb-10 text-black">Edit Your Blog</h1>

      <form action={updateBlog} className="border-4 border-black p-10 bg-white flex flex-col gap-6">
        <div>
          <label className="text-2xl font-bold text-black block mb-2">Blog Title:</label>
          <input
            type="text"
            name="title"
            required
            defaultValue={blog.title} 
            className="border-4 border-black p-4 text-xl w-full"
          />
        </div>

        <div>
          <label className="text-2xl font-bold text-black block mb-2">Blog Content:</label>
          <textarea
            name="content"
            required
            rows={5}
            defaultValue={blog.content}
            className="border-4 border-black p-4 text-xl w-full"
          />
        </div>

        <button type="submit" className="border-4 border-black p-4 text-2xl font-bold bg-yellow-200 cursor-pointer mt-4">
          Update Blog!
        </button>
      </form>
    </main>
  );
}
import Link from "next/link";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; page?: string }>;
}) {
  const resolvedParams = await searchParams;

  const query = resolvedParams.query || "";
  const currentPage = Number(resolvedParams.page) || 1;
  
  const limit = 5;
  const skip = (currentPage - 1) * limit;

  let apiLink = `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`;
  if (query) {
    apiLink = `https://dummyjson.com/posts/search?q=${query}&limit=${limit}&skip=${skip}`;
  }

  const response = await fetch(apiLink);

  if (!response.ok) {
    throw new Error("The API failed to send data.");
  }

  const data = await response.json();
  const blogs = data.posts;

  return (
    <main className="p-10">
      <h1 className="text-5xl font-bold mb-10 text-black">Latest English Articles</h1>

      <form action="/" className="mb-10 flex gap-4">
        <input
          type="text"
          name="query"
          defaultValue={query}
          placeholder="Search blogs..."
          className="border-4 border-black p-4 text-2xl w-full"
        />
        <button type="submit" className="border-4 border-black p-4 text-2xl font-bold bg-yellow-200 cursor-pointer">
          Search
        </button>
      </form>

      <div>
        {blogs.map((blog: any) => (
          <div key={blog.id} className="border-4 border-black p-6 mb-10 bg-white">
            <h2 className="text-3xl font-bold text-black mb-4">{blog.title}</h2>
            <p className="text-xl text-black mb-6">{blog.body.substring(0, 100)}...</p>
            
            <Link 
              href={`/blog/${blog.id}`} 
              className="font-bold text-blue-600 underline text-xl"
            >
              Read Full Article -{">"}
            </Link>
          </div>
        ))}
      </div>
      
      <div className="flex gap-4 mt-10 border-t-8 border-black pt-10">
        <Link 
          href={`/?query=${query}&page=${currentPage > 1 ? currentPage - 1 : 1}`}
          className="border-4 border-black p-4 font-bold text-xl bg-gray-200"
        >
          {"<- Previous"}
        </Link>
        
        <span className="p-4 font-bold text-2xl">Page {currentPage}</span>
        
        <Link 
          href={`/?query=${query}&page=${currentPage + 1}`}
          className="border-4 border-black p-4 font-bold text-xl bg-gray-200"
        >
          {"Next ->"}
        </Link>
      </div>

    </main>
  );
}
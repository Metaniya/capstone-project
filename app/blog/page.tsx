import Link from "next/link";

export default function Blog() {
  const posts = ["learning-nextjs", "my-capstone-journey"];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">My Blog</h2>
      <div className="space-y-4">
        {posts.map((post) => (
          <Link 
            key={post} 
            href={`/blog/${post}`} 
            className="block border-b pb-4 hover:text-blue-600 transition"
          >
            <h3 className="text-xl font-semibold capitalize">{post.replace(/-/g, ' ')}</h3>
            <p className="text-sm text-gray-500">Click to read more...</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
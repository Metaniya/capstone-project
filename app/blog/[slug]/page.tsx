export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  // We await the params to get the value of the [slug]
  const { slug } = await params;

  return (
    <article className="max-w-2xl mx-auto py-10">
      <h1 className="text-4xl font-extrabold capitalize mb-4">{slug.replace(/-/g, ' ')}</h1>
      <p className="text-gray-600">
        This is the dynamic content for the post: <strong>{slug}</strong>.
      </p>
      <p className="mt-4 text-gray-500">
        In a real application, you would fetch data from a database or a Markdown file based on this slug.
      </p>
    </article>
  );
}
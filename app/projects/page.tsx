export default function Projects() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">My Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 border rounded-lg shadow-sm hover:border-blue-500 transition">
          <h3 className="font-semibold text-lg">Project One</h3>
          <p className="text-gray-600">A brief description of your first project.</p>
        </div>
        <div className="p-6 border rounded-lg shadow-sm hover:border-blue-500 transition">
          <h3 className="font-semibold text-lg">Project Two</h3>
          <p className="text-gray-600">A brief description of your second project.</p>
        </div>
      </div>
    </div>
  );
}
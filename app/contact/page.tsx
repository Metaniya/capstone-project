export default function Contact() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Contact Me</h2>
      <p className="text-gray-600">
        Have questions? Feel free to reach out via email or connect on social media.
      </p>
      <form className="space-y-4 max-w-md">
        <input type="email" placeholder="Your Email" className="w-full p-2 border rounded" />
        <textarea placeholder="Your Message" className="w-full p-2 border rounded h-32"></textarea>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Send Message</button>
      </form>
    </div>
  );
}
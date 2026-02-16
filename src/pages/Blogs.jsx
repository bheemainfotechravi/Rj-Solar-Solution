import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";
import HeroImage from "../assets/hero-solar.jpg";
import { blogsData } from "../data/blog.data.js";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    // Static Data Load
    setBlogs(blogsData);
    setLoading(false);

    const onScroll = () => setIsSticky(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const resolveImage = (img) => {
    if (!img) return "https://via.placeholder.com/600x400";
    if (img.startsWith("http") || img.startsWith("/")) return img;
    return img;
  };

  if (loading) return <Spinner loading={loading} />;

  return (
    <div className="font-sans text-slate-800 bg-[#fbfcfd] min-h-screen">
      <Navbar isSticky={isSticky} />

      {/* HERO */}
      <section className="relative h-[450px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src={HeroImage}
            alt="Solar Energy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Insights for a Greener Tomorrow
          </h1>
          <p className="text-lg text-gray-200">
            Solar installation, cost savings & sustainable living guides.
          </p>
        </div>
      </section>

      {/* BLOG GRID */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10">Featured Articles</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={resolveImage(blog.image)}
                alt={blog.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{blog.title}</h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {blog.description.replace(/<[^>]*>?/gm, "").substring(0, 120)}...
                </p>

                <Link
                  to={`/blogs/${blog.slug}`}
                  className="text-green-600 font-semibold hover:underline"
                >
                  Read Full Article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blogs;

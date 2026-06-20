import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";
import SEO from "@/seo/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        path="/404"
      />
      <section className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <p className="font-heading text-7xl font-bold gold-text sm:text-8xl">404</p>
        <h1 className="mt-4 font-heading text-2xl font-semibold text-ink-white sm:text-3xl">
          This Page Couldn't Be Found
        </h1>
        <p className="mt-3 max-w-md text-ink-gray">
          The page you're looking for may have been moved or no longer exists.
        </p>
        <Link to="/" className="btn-primary mt-8 inline-flex">
          Back To Home <HiOutlineArrowRight />
        </Link>
      </section>
    </>
  );
}

import SEO from "@/seo/SEO";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Stats from "@/components/home/Stats";
import FeaturedWorks from "@/components/home/FeaturedWorks";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import Testimonials from "@/components/home/Testimonials";
import PricingPreview from "@/components/home/PricingPreview";
import InstagramFeed from "@/components/home/InstagramFeed";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import { BUSINESS } from "@/data/site";

export default function Home() {
  return (
    <>
      <SEO
        title={`${BUSINESS.name} | Best Wedding Photographer in Visakhapatnam`}
        description="Premium wedding, pre-wedding, fashion & cinematic photography studio in Visakhapatnam. 4.9★ rated with 36+ reviews. Capturing Moments. Creating Timeless Memories."
        path="/"
      />
      <Hero />
      <Intro />
      <Stats />
      <FeaturedWorks />
      <ServicesOverview />
      <WhyChooseUs />
      <PortfolioPreview />
      <Testimonials />
      <PricingPreview />
      <InstagramFeed />
      <FAQ />
      <ContactCTA />
    </>
  );
}

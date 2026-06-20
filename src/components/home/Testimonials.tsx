import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StarRating from "@/components/ui/StarRating";
import { TESTIMONIALS } from "@/data/content";
import { BUSINESS } from "@/data/site";

export default function Testimonials() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Client Love"
        title="What Our Clients Say"
        description={`Rated ${BUSINESS.rating}★ by ${BUSINESS.reviewCount}+ happy clients across Visakhapatnam.`}
      />

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={24}
        slidesPerView={1}
        loop
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="!pb-12"
      >
        {TESTIMONIALS.map((t) => (
          <SwiperSlide key={t.id}>
            <div className="glass-card flex h-full flex-col p-7">
              <StarRating rating={t.rating} />
              <p className="mt-4 flex-1 font-heading text-lg italic leading-relaxed text-ink-white">
                "{t.text}"
              </p>
              <div className="mt-6 border-t border-glass-border pt-4">
                <p className="font-semibold text-ink-white">{t.name}</p>
                <p className="text-xs uppercase tracking-wider text-ink-gray">{t.event}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
}

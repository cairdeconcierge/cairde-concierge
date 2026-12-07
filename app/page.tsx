import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/ui/Reveal";
import Banner from "@/components/home/Banner";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Offer from "@/components/home/Offer";
import Package from "@/components/home/Package";
import Process from "@/components/home/Process";
import Reviews from "@/components/home/Reviews";
import Sign from "@/components/home/Sign";
import { getPublishedReviews } from "@/utils/supabase/queries";

// Re-fetch reviews from Supabase at most once a minute
export const revalidate = 60;

export default async function Home() {
  const reviews = await getPublishedReviews();

  return (
    <>
      <Header />
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <Sign />
      </Reveal>
      <Reveal>
        <Process />
      </Reveal>
      {/* <Reveal> */}
        <Offer />
      {/* </Reveal> */}
      {/* <Reveal>
        <Package />
      </Reveal> */}
      <Reveal>
        <Journey />
      </Reveal>
      <Reviews reviews={reviews} />
      <Reveal>
        <Faq />
      </Reveal>
      <Reveal>
        <Banner />
      </Reveal>
      <Footer />
    </>
  );
}

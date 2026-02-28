import FeatureCourses from "@/components/FeatureCourses";
import { GridBackgroundDemo } from "@/components/GridBackgroundDemo";
import HeroSection from "@/components/HeroSection";
import Instructers from "@/components/Instructers";
import MovingCards from "@/components/MovingCards";
import UpcomingWebiners from "@/components/UpcomingWebiners";
import WhyChooseUs from "@/components/WhyChooseUs";
import { main } from "motion/react-client";

export default function Home() {
  return (
   <main className="min-h-screen bg-black/[0.96]  antialiased bg-grid-white">

    <h1 className="text-2xl text-center "> chai </h1>


<HeroSection/>
<FeatureCourses/>
<WhyChooseUs/>
<GridBackgroundDemo/>
<UpcomingWebiners/>
<MovingCards/>

<Instructers/>

   </main>
  );
}

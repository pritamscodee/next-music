import FeatureCourses from "@/components/FeatureCourses";
import HeroSection from "@/components/HeroSection";
import { main } from "motion/react-client";

export default function Home() {
  return (
   <main className="min-h-screen bg-black/[0.96]  antialiased bg-grid-white">

    <h1 className="text-2xl text-center "> chai </h1>


<HeroSection/>
<FeatureCourses/>

   </main>
  );
}

import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/HeroSection";
import SectionDivider from "@/components/ui/SectionDivider";

const SkillsSection = dynamic(() => import("@/components/sections/SkillsSection"));
const ResumeSection = dynamic(() => import("@/components/sections/ResumeSection"));
const BlogSection = dynamic(() => import("@/components/sections/BlogSection"));

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SectionDivider variant="wave" />
      <SkillsSection />
      <SectionDivider variant="curve" flip />
      <ResumeSection />
      <SectionDivider variant="tilt" />
      <BlogSection />
    </main>
  );
}

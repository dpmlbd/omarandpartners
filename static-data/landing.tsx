import {
  RiGlobalLine,
  RiLeafLine,
  RiFocus3Line,
} from "@remixicon/react";
import { siteConfig } from "@/config/site";

const comp1 = siteConfig.companies[1];
const comp2 = siteConfig.companies[2];
const comp3 = siteConfig.companies[3];

export interface HeroSlide {
  src: string;
  label: string;
  tag: string;
}

export const heroSlides: HeroSlide[] = [
  { src: "/images/landing_hero.jpg", label: comp1?.description || "Consultancy", tag: `01 / ${comp1?.name || "Kolpoporishor"}` },
  { src: "/images/landing_hero_2.jpg", label: comp2?.description || "Consultancy & Construction", tag: `02 / ${comp2?.name || "Kolpokowsol"}` },
  { src: "/images/landing_hero_3.jpg", label: comp3?.description || "Building Materials — Coming Soon", tag: `03 / ${comp3?.name || "INEX"}` },
];

export interface WhyItem {
  icon: React.ReactNode;
  title: string;
  shortDesc: string;
  desc: string;
  image: string;
}

export const whyItems: WhyItem[] = [
  {
    icon: <RiGlobalLine size={22} />,
    title: "Global Perspective",
    shortDesc: "International standards executed with local precision.",
    desc: "Drawing inspiration from international standards while executing with local precision and cultural intelligence. Our portfolio spans 18 countries, yet every project retains the specificity of its context. We believe global fluency and local sensitivity are not opposites — they are co-dependencies.",
    image: "/images/landing_hero.jpg",
  },
  {
    icon: <RiFocus3Line size={22} />,
    title: "Holistic Control",
    shortDesc: "Uncompromising quality across every project.",
    desc: `Managing ${comp1?.description?.toLowerCase() || "consultancy"}, ${comp2?.description?.toLowerCase() || "consultancy & construction"}, and materials under one roof ensures uncompromising quality across every project. This vertical integration eliminates the handoff gaps that plague multi-vector projects, ensuring design intent survives from schematic to specification.`,
    image: "/images/kk_hero.jpg",
  },
  {
    icon: <RiLeafLine size={22} />,
    title: "Sustainable Future",
    shortDesc: "Environmentally conscious, built for longevity.",
    desc: "Engineering solutions that are environmentally conscious, resource-efficient, and built for longevity. Sustainability is not an afterthought — it is embedded in our material selection, structural logic, and lifecycle planning from day one.",
    image: "/images/kp_hero.jpg",
  },
];

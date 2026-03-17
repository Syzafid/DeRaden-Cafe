import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import AboutSection from "@/components/home/AboutSection";
import FeaturedMenuSection from "@/components/home/FeaturedMenuSection";
import TeamSection from "@/components/home/TeamSection";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

interface Hero {
  title: string;
  subtitle: string;
  background_image?: string;
  button_text: string;
  button_link: string;
}

interface About {
  title: string;
  content_1: string;
  content_2?: string;
  image?: string;
  button_text: string;
  button_link: string;
}

interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image?: string;
  twitter_link?: string;
  instagram_link?: string;
  linkedin_link?: string;
}

interface IndexProps {
  featuredProducts?: Product[];
  hero?: Hero;
  about?: About;
  features?: Feature[];
  teams?: TeamMember[];
}

const Index = ({ featuredProducts = [], hero, about, features = [], teams = [] }: IndexProps) => {
  return (
    <Layout>
      <HeroSection hero={hero} />
      <FeaturesSection features={features} />
      <FeaturedMenuSection products={featuredProducts} />
      <AboutSection about={about} />
      <TeamSection teams={teams} />
    </Layout>
  );
};

export default Index;

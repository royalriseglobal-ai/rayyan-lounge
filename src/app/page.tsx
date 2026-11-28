import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import ExperienceAndReviews from "@/components/ExperienceAndReviews";
import LocationFooter from "@/components/LocationFooter";
import CartDrawer from "@/components/CartDrawer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <Hero />
      <MenuSection />
      <ExperienceAndReviews />
      <LocationFooter />
      <CartDrawer />
      <BookingModal />
    </main>
  );
}
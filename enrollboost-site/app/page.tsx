import { HomeLanding } from "@/components/home-landing";
import { BookingCTA } from "@/components/booking-cta";

export default function HomePage() {
  return (
    <>
      <HomeLanding />
      <BookingCTA
        title="Ready to fill your classrooms?"
        subtitle="Book a call and we'll help you choose the right plan and a start date."
      />
    </>
  );
}

import type { Metadata } from "next";
import { PilotLanding } from "@/components/pilot-landing";
import { BookingCTA } from "@/components/booking-cta";

export const metadata: Metadata = {
  title: "90-Day Booked Tours System for K-12 School Enrollment",
  description:
    "We run the ads, follow up with every lead, and book tours at your K-12 school. 10 booked tours in 90 days, or we work with no service fee until you get them. Conditions apply.",
};

export default function PilotPage() {
  return (
    <>
      <PilotLanding />
      <BookingCTA
        title="Ready to fill your classrooms?"
        subtitle="Book a call to see if the 90-Day Booked Tours System fits your school and choose a start date."
      />
    </>
  );
}

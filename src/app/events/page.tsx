import Partners from "@/components/shared/Partners";
import SubpageHero from "@/components/shared/SubpageHero";
import SubpageEnquiry from "@/components/shared/SubpageEnquiry";
import UpcomingEventsSection from "@/app/events/_components/UpcomingEventsSection";
import SuccessfulEventsSection from "@/app/events/_components/SuccessfulEventsSection";

export default function EventsPage() {
  return (
    <>
      <SubpageHero
        badge="Events & Activations"
        title="Robotics experiences that earn attention."
        description="Venue-ready activations built around your audience and space."
        primary={{ label: "View Successful Events", href: "#successful-events" }}
        secondary={{ label: "Book an Event", href: "#apply" }}
      />

      <UpcomingEventsSection />
      <SuccessfulEventsSection />
      <Partners />

      <SubpageEnquiry
        eyebrow="Plan an event"
        description="Share your venue, audience and date. We’ll shape the right format."
      />
    </>
  );
}

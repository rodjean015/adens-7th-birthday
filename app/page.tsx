import { EventJsonLd } from "./_components/EventJsonLd";
import { Invitation } from "./_components/Invitation";

/** The general invitation, without a guest's name. */
export default function Home() {
  return (
    <>
      <EventJsonLd />
      <Invitation />
    </>
  );
}

import PageTransition from "../components/PageTransition.jsx";
import ContactSection from "../sections/ContactSection.jsx";

export default function Contact() {
  return (
    <PageTransition title="Contact">
      <div className="pt-20 md:pt-24">
        <ContactSection headingAs="h1" />
      </div>
    </PageTransition>
  );
}

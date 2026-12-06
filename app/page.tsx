import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import BusinessDomains from "@/components/BusinessDomains";
import DatacenterFeature from "@/components/DatacenterFeature";
import InsightsPreview from "@/components/InsightsPreview";
import GroupCompanies from "@/components/GroupCompanies";
import PartnerCompanies from "@/components/PartnerCompanies";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <BusinessDomains />
        <DatacenterFeature />
        <InsightsPreview />
        <GroupCompanies />
        <PartnerCompanies />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

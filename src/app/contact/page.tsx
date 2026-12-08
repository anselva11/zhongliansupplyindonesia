import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Building2, MessageCircle, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import CTASection from "@/components/CTASection";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ZHONGLIAN SUPPLY CHAIN for warehousing inquiries, cold storage availability, dry warehouse space, or long-term B2B supply chain cooperation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Corporate Contact"
        title="Contact Zhonglian Supply Chain"
        description="Connect with our warehousing and business cooperation team to discuss storage capacity, facility inspections, or service agreements."
        breadcrumb="Contact Us"
        backgroundImage="/images/loading-bay-operations.jpg"
      />

      <section className="bg-[#F3F5F8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Contact Information Column */}
            <div className="lg:col-span-5 space-y-8">
              <SectionHeading
                eyebrow="Headquarters & Operations"
                title="Business Contact Details"
                description="Reach our corporate office and warehouse operations desk directly using the contact details below."
              />

              <div className="bg-white border border-[#DDE3EC] p-7 rounded-[2px] space-y-6">
                <div className="flex items-start gap-4 pb-5 border-b border-[#DDE3EC]">
                  <div className="w-10 h-10 bg-[#102B50] text-white flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8794A5]">
                      Company Name
                    </p>
                    <p className="text-base font-bold text-[#0A1D35] mt-0.5">
                      {SITE_CONFIG.legalName}
                    </p>
                    <p className="text-xs text-[#4A5A6E] mt-0.5">
                      {SITE_CONFIG.companyName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#1B4778] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8794A5]">
                      Business Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="inline-block text-sm font-medium text-[#0A1D35] hover:text-[#1B4778] mt-0.5 transition-colors"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#1B4778] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8794A5]">
                      Phone Number
                    </p>
                    <a
                      href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                      className="inline-block text-sm font-medium text-[#0A1D35] hover:text-[#1B4778] mt-0.5 transition-colors"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle className="w-5 h-5 text-[#166534] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8794A5]">
                      WhatsApp Business
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166534] hover:text-[#15803D] mt-0.5 transition-colors"
                    >
                      <span>{SITE_CONFIG.contact.phone}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#1B4778] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8794A5]">
                      Office &amp; Facility Address
                    </p>
                    <p className="text-sm font-medium text-[#0A1D35] mt-0.5 leading-relaxed">
                      {SITE_CONFIG.contact.addressLine1}
                      {SITE_CONFIG.contact.addressLine2 ? (
                        <>
                          <br />
                          {SITE_CONFIG.contact.addressLine2}
                        </>
                      ) : null}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#1B4778] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8794A5]">
                      Operating Hours
                    </p>
                    <p className="text-sm font-medium text-[#0A1D35] mt-0.5">
                      {SITE_CONFIG.contact.operatingHours}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DDE3EC]">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-[#166534] hover:bg-[#15803D] text-white font-bold text-sm px-6 py-3.5 rounded-[2px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat via WhatsApp ({SITE_CONFIG.contact.phone})</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Business Inquiry Form Column */}
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Direct Message"
                title="Send a Business Inquiry"
                description="Have a general warehousing question or wish to schedule a call with our operations team? Complete the form below."
              />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <CTASection
        heading="Looking for Long-Term Warehouse Cooperation?"
        description="Explore our dedicated warehouse leasing, cold storage cooperation, and B2B partnership models."
        buttonLabel="Explore Business Partnerships"
        buttonHref="/partnerships"
      />
    </>
  );
}

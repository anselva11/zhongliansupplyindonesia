"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Info, MessageCircle, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

interface PartnershipFormState {
  companyName: string;
  contactPerson: string;
  businessEmail: string;
  phoneNumber: string;
  industry: string;
  warehouseType: string;
  storageRequirements: string;
  details: string;
}

const INITIAL_STATE: PartnershipFormState = {
  companyName: "",
  contactPerson: "",
  businessEmail: "",
  phoneNumber: "",
  industry: "",
  warehouseType: "",
  storageRequirements: "",
  details: "",
};

function buildPartnershipWhatsAppMessage(data: PartnershipFormState): string {
  const lines = [
    "Hello Zhonglian Supply Chain,",
    "I would like to submit a B2B Partnership Inquiry:",
    data.companyName ? `- Company: ${data.companyName}` : "",
    data.contactPerson ? `- Contact Person: ${data.contactPerson}` : "",
    data.businessEmail ? `- Email: ${data.businessEmail}` : "",
    data.phoneNumber ? `- Phone: ${data.phoneNumber}` : "",
    data.industry ? `- Industry: ${data.industry}` : "",
    data.warehouseType ? `- Warehouse Type: ${data.warehouseType}` : "",
    data.storageRequirements ? `- Estimated Storage: ${data.storageRequirements}` : "",
    data.details ? `- Details: ${data.details}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

export default function PartnershipForm({
  defaultWarehouseType = "",
}: {
  defaultWarehouseType?: string;
}) {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") ?? "";
  const prefilledWarehouse =
    defaultWarehouseType ||
    (serviceParam.includes("Cold")
      ? "Ice & Cold Storage"
      : serviceParam.includes("Dry")
      ? "Dry Warehouse"
      : serviceParam.includes("General")
      ? "General Goods Storage"
      : serviceParam.includes("Dedicated")
      ? "Dedicated Warehouse Solutions"
      : serviceParam.includes("Shared")
      ? "Shared Warehouse Solutions"
      : "");

  const [form, setForm] = useState<PartnershipFormState>({
    ...INITIAL_STATE,
    warehouseType: prefilledWarehouse,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof PartnershipFormState, string>>>({});
  const [submittedData, setSubmittedData] = useState<PartnershipFormState | null>(null);

  const validate = () => {
    const nextErrors: Partial<Record<keyof PartnershipFormState, string>> = {};
    if (!form.companyName.trim()) nextErrors.companyName = "Company name is required.";
    if (!form.contactPerson.trim()) nextErrors.contactPerson = "Contact person is required.";
    if (!form.businessEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail)) {
      nextErrors.businessEmail = "Please enter a valid business email address.";
    }
    if (!form.phoneNumber.trim()) nextErrors.phoneNumber = "Phone number is required.";
    if (!form.industry.trim()) nextErrors.industry = "Please select or enter your industry.";
    if (!form.warehouseType.trim()) nextErrors.warehouseType = "Please select required warehouse type.";
    if (!form.storageRequirements.trim()) {
      nextErrors.storageRequirements = "Please describe your estimated storage requirements.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData(form);
  };

  const handleWhatsAppSend = () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const url = getWhatsAppUrl(buildPartnershipWhatsAppMessage(form));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (submittedData) {
    const whatsAppHref = getWhatsAppUrl(
      buildPartnershipWhatsAppMessage(submittedData)
    );
    return (
      <div className="bg-white border border-[#102B50] p-7 sm:p-9 rounded-[2px] space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#102B50] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B4778]">
              Demo Inquiry Preview Recorded
            </p>
            <h3 className="text-xl font-bold text-[#0A1D35] mt-1">
              Partnership Inquiry Validated (Demo Mode)
            </h3>
          </div>
        </div>

        <div className="bg-[#F3F5F8] border border-[#DDE3EC] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#4A5A6E]">
          <Info className="w-4 h-4 text-[#102B50] shrink-0 mt-0.5" />
          <p>
            <strong>Notice:</strong> This initial corporate profile website operates without a connected backend server. No email or inquiry has been transmitted externally. Connect a backend API or mail endpoint before production launch.
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-[#DDE3EC] pt-4">
          <div>
            <dt className="text-xs font-semibold text-[#8794A5] uppercase">Company Name</dt>
            <dd className="font-medium text-[#0A1D35] mt-0.5">{submittedData.companyName}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#8794A5] uppercase">Contact Person</dt>
            <dd className="font-medium text-[#0A1D35] mt-0.5">{submittedData.contactPerson}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#8794A5] uppercase">Business Email</dt>
            <dd className="font-medium text-[#0A1D35] mt-0.5">{submittedData.businessEmail}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#8794A5] uppercase">Required Warehouse Type</dt>
            <dd className="font-medium text-[#0A1D35] mt-0.5">{submittedData.warehouseType}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#15803D] text-white text-sm font-bold px-6 py-3 rounded-[2px] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Inquiry via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setForm(INITIAL_STATE);
              setErrors({});
            }}
            className="inline-flex items-center justify-center bg-[#102B50] hover:bg-[#1B4778] text-white text-sm font-semibold px-6 py-3 rounded-[2px] transition-colors"
          >
            Reset Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#DDE3EC] p-6 sm:p-8 lg:p-10 rounded-[2px] space-y-6"
    >
      <div className="bg-[#F3F5F8] border-l-4 border-[#102B50] p-4 text-xs sm:text-sm text-[#4A5A6E]">
        Frontend validation &amp; demo submission preview — ready for integration with your corporate CRM or mail gateway.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="p-company" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Company Name *
          </label>
          <input
            id="p-company"
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            placeholder="e.g., Pacific Trade Logistics Ltd."
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.companyName && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="p-contact" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Contact Person *
          </label>
          <input
            id="p-contact"
            type="text"
            value={form.contactPerson}
            onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
            placeholder="Full name and title"
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.contactPerson && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.contactPerson}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="p-email" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Business Email *
          </label>
          <input
            id="p-email"
            type="email"
            value={form.businessEmail}
            onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
            placeholder="name@company.com"
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.businessEmail && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.businessEmail}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="p-phone" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Phone Number *
          </label>
          <input
            id="p-phone"
            type="tel"
            value={form.phoneNumber}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            placeholder="+[Country Code] Phone Number"
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          />
          {errors.phoneNumber && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.phoneNumber}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="p-industry" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Company Industry *
          </label>
          <select
            id="p-industry"
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          >
            <option value="">Select industry sector</option>
            <option value="Manufacturers">Manufacturers</option>
            <option value="Importers / Exporters">Importers / Exporters</option>
            <option value="Food & Beverage">Food &amp; Beverage Companies</option>
            <option value="Distributors">Distributors</option>
            <option value="Retail Companies">Retail Companies</option>
            <option value="Industrial Suppliers">Industrial Suppliers</option>
            <option value="International Trading">International Trading Companies</option>
          </select>
          {errors.industry && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.industry}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="p-warehouse" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
            Required Warehouse Type *
          </label>
          <select
            id="p-warehouse"
            value={form.warehouseType}
            onChange={(e) => setForm({ ...form, warehouseType: e.target.value })}
            className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
          >
            <option value="">Select warehouse requirement</option>
            <option value="Ice & Cold Storage">Ice &amp; Cold Storage Warehouse</option>
            <option value="Dry Warehouse">Dry Warehouse</option>
            <option value="General Goods Storage">General Goods Storage</option>
            <option value="Dedicated Warehouse Solutions">Dedicated Warehouse Space</option>
            <option value="Shared Warehouse Solutions">Shared Warehouse Facilities</option>
            <option value="Combined Cold & Dry Storage">Combined Cold &amp; Dry Storage</option>
          </select>
          {errors.warehouseType && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.warehouseType}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="p-storage" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
          Estimated Storage Requirements *
        </label>
        <input
          id="p-storage"
          type="text"
          value={form.storageRequirements}
          onChange={(e) => setForm({ ...form, storageRequirements: e.target.value })}
          placeholder="e.g., Estimated pallet count, square meters, or container frequency"
          className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
        />
        {errors.storageRequirements && (
          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.storageRequirements}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="p-details" className="block text-xs font-bold uppercase tracking-wider text-[#0A1D35] mb-2">
          Partnership Details
        </label>
        <textarea
          id="p-details"
          rows={4}
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          placeholder="Describe your goods category, expected partnership duration, loading/unloading preferences, and timeline."
          className="w-full border border-[#DDE3EC] focus:border-[#102B50] focus:outline-none px-4 py-3 text-sm rounded-[2px] bg-white text-[#0A1D35]"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="button"
          onClick={handleWhatsAppSend}
          className="inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#15803D] text-white font-bold text-sm px-7 py-4 rounded-[2px] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send Directly via WhatsApp</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center bg-[#102B50] hover:bg-[#1B4778] text-white font-bold text-sm px-7 py-4 rounded-[2px] transition-colors"
        >
          Submit Business Inquiry
        </button>
      </div>
    </form>
  );
}

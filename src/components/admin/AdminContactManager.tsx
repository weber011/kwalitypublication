import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { type PhoneContact } from '../../config/business';
import { type EditableContactConfig, useSiteData } from '../../context/SiteDataContext';

function PhoneListEditor({
  title,
  phones,
  onChange,
}: {
  title: string;
  phones: PhoneContact[];
  onChange: (next: PhoneContact[]) => void;
}) {
  const updateItem = (idx: number, field: keyof PhoneContact, val: string) => {
    const next = phones.map((p, i) => (i === idx ? { ...p, [field]: val } : p));
    onChange(next);
  };

  const addItem = () => {
    onChange([
      ...phones,
      { display: '', e164: '+91', label: `${title} ${phones.length + 1}` },
    ]);
  };

  const removeItem = (idx: number) => {
    if (phones.length <= 1) return;
    onChange(phones.filter((_, i) => i !== idx));
  };

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#334155]">{title}</p>
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1 rounded-full bg-[#1E3A8A] px-3 py-1 text-[11px] font-extrabold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-3 w-3" />
          <span>Add Number</span>
        </button>
      </div>

      <div className="mt-3 space-y-2.5">
        {phones.map((phone, idx) => (
          <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center">
            <input
              type="text"
              value={phone.display}
              onChange={(e) => updateItem(idx, 'display', e.target.value)}
              placeholder="Display (e.g. 9837473525)"
              className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] sm:col-span-5"
            />
            <input
              type="text"
              value={phone.e164}
              onChange={(e) => updateItem(idx, 'e164', e.target.value)}
              placeholder="Dial E.164 (e.g. +919837473525)"
              className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] sm:col-span-5"
            />
            <button
              type="button"
              onClick={() => removeItem(idx)}
              disabled={phones.length <= 1}
              aria-label="Remove phone number"
              className="inline-flex min-h-[36px] items-center justify-center rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-2.5 text-xs font-bold text-[#B91C1C] hover:bg-[#FEE2E2] disabled:opacity-40 sm:col-span-2"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminContactManager() {
  const { contactConfig, updateContactConfig, resetContactToDefault } = useSiteData();
  const [form, setForm] = useState<EditableContactConfig>(contactConfig);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setForm(contactConfig);
  }, [contactConfig]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateContactConfig({
      ...form,
      generalPhones: form.generalPhones.filter((p) => p.display.trim()),
      dealershipPhones: form.dealershipPhones.filter((p) => p.display.trim()),
    });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
            Bottom Contact Section &amp; Footer Contact
          </h2>
          <p className="text-xs font-medium text-[#4B5563]">
            Changes saved here update the Contact section, Location Map page, Footer, and WhatsApp
            button.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset contact details back to defaults?')) {
              resetContactToDefault();
            }
          }}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-extrabold text-[#475569] hover:bg-[#F8FAFC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6">
        {/* Address */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#334155]">
            Office Address
          </p>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={form.address.line1}
              onChange={(e) =>
                setForm({ ...form, address: { ...form.address, line1: e.target.value } })
              }
              placeholder="Address Line 1"
              className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
            <input
              type="text"
              required
              value={form.address.line2}
              onChange={(e) =>
                setForm({ ...form, address: { ...form.address, line2: e.target.value } })
              }
              placeholder="Address Line 2"
              className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
            <input
              type="text"
              required
              value={form.address.cityStatePin}
              onChange={(e) =>
                setForm({ ...form, address: { ...form.address, cityStatePin: e.target.value } })
              }
              placeholder="City, State & PIN"
              className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
          </div>
        </div>

        {/* Email & Primary WhatsApp */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              Contact Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              WhatsApp Number (Digits with Country Code)
            </label>
            <input
              type="text"
              required
              value={form.whatsappDigits}
              onChange={(e) => setForm({ ...form, whatsappDigits: e.target.value.replace(/\D/g, '') })}
              placeholder="919012324445"
              className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#334155]">
              WhatsApp Display Label
            </label>
            <input
              type="text"
              value={form.whatsappDisplay}
              onChange={(e) => setForm({ ...form, whatsappDisplay: e.target.value })}
              placeholder="+91 90123 24445"
              className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A]"
            />
          </div>
        </div>

        {/* Phone Lists */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <PhoneListEditor
            title="General Office Phones"
            phones={form.generalPhones}
            onChange={(generalPhones) => setForm({ ...form, generalPhones })}
          />
          <PhoneListEditor
            title="Dealership Enquiry Phones"
            phones={form.dealershipPhones}
            onChange={(dealershipPhones) => setForm({ ...form, dealershipPhones })}
          />
        </div>

        {/* Google Maps URLs */}
        <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#334155]">
            Google Maps Links
          </p>
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#475569]">
                Map Embed URL (iframe src)
              </label>
              <input
                type="url"
                value={form.maps.embedUrl}
                onChange={(e) =>
                  setForm({ ...form, maps: { ...form.maps, embedUrl: e.target.value } })
                }
                className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold text-[#475569]">
                  Directions URL
                </label>
                <input
                  type="url"
                  value={form.maps.directionsUrl}
                  onChange={(e) =>
                    setForm({ ...form, maps: { ...form.maps, directionsUrl: e.target.value } })
                  }
                  className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#475569]">
                  Open in Google Maps URL
                </label>
                <input
                  type="url"
                  value={form.maps.openInMapsUrl}
                  onChange={(e) =>
                    setForm({ ...form, maps: { ...form.maps, openInMapsUrl: e.target.value } })
                  }
                  className="mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
          {savedToast ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Contact details updated live!</span>
            </span>
          ) : (
            <span className="text-xs font-medium text-[#64748B]">
              Updates reflect on Contact Page &amp; Footer immediately.
            </span>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#15803D] px-6 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#166534]"
          >
            <Save className="h-4 w-4" />
            <span>Save Contact Section</span>
          </button>
        </div>
      </div>
    </form>
  );
}

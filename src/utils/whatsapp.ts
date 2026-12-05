import { BUSINESS_CONFIG } from '../config/business';

export interface DealerEnquiryPayload {
  name: string;
  businessName: string;
  mobile: string;
  whatsapp: string;
  city: string;
  state: string;
  enquiryType: string;
  interestedIn: string;
  message?: string;
  attachmentName?: string;
}

/**
 * Generates an official WhatsApp click-to-chat URL (https://wa.me/...)
 * Works across Android, iOS, Desktop WhatsApp Web, and browsers without the app installed.
 */
export function buildWhatsAppUrl(
  message: string,
  phoneDigits: string = BUSINESS_CONFIG.whatsapp.primaryDigits
): string {
  const sanitizedDigits = phoneDigits.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${sanitizedDigits}?text=${encodedText}`;
}

export function buildGeneralWhatsAppMessage(): string {
  return [
    'Hello Kwality Publications,',
    'I would like to enquire about your school publications (Nursery to Class 8) and digital learning solutions.',
    'Please share more details.',
    'Thank you.',
  ].join('\n');
}

export function buildBookEnquiryMessage(itemTitle: string, medium?: string): string {
  const mediumLine = medium ? `Medium Preference: ${medium}\n` : '';
  return [
    'Hello Kwality Publications,',
    `I would like to enquire about your publications: ${itemTitle}.`,
    mediumLine ? mediumLine.trimEnd() : null,
    'Please share catalogue details and availability.',
    'Thank you.',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildDigitalFeatureEnquiryMessage(featureTitle: string): string {
  return [
    'Hello Kwality Publications,',
    `I would like to learn more about "${featureTitle}" and how it integrates with your school books.`,
    'Please share details for our school / business.',
    'Thank you.',
  ].join('\n');
}

export function buildDealerEnquiryMessage(data: DealerEnquiryPayload): string {
  const optionalMessage = data.message?.trim() ? data.message.trim() : 'N/A';
  const orgLabel =
    data.enquiryType === 'School'
      ? 'School Name'
      : data.enquiryType === 'Wholesaler' ||
          data.enquiryType === 'Retailer / Book Shop' ||
          data.enquiryType === 'Book Distributor'
        ? 'Firm / Shop Name'
        : 'Firm / Shop / School';

  const lines = [
    'Hello Kwality Publications,',
    'I am interested in becoming a business partner.',
    `Name: ${data.name.trim()}`,
    `${orgLabel}: ${data.businessName.trim()}`,
    `Mobile Number: ${data.mobile.trim()}`,
    `WhatsApp Number: ${data.whatsapp.trim()}`,
    `City: ${data.city.trim()}`,
    `State: ${data.state.trim()}`,
    `Enquiry Type: ${data.enquiryType}`,
    `Interested In: ${data.interestedIn}`,
  ];

  if (data.attachmentName) {
    const uploadLabel =
      data.enquiryType === 'School' ? 'Visiting Card / Banner' : 'Visiting Card';
    lines.push(`${uploadLabel}: ${data.attachmentName} (Attached in chat)`);
  }

  lines.push(
    `Message: ${optionalMessage}`,
    'I would like to know more about your dealership opportunities and educational publications.',
    'Thank you.'
  );

  return lines.join('\n');
}

export interface QuickPopupEnquiryPayload {
  role: 'Seller' | 'Distributor' | 'School';
  organizationName: string;
  name: string;
  phone: string;
}

export function buildQuickPopupEnquiryMessage(data: QuickPopupEnquiryPayload): string {
  const orgLabel = data.role === 'School' ? 'School Name' : 'Company / Firm Name';
  return [
    'Hello Kwality Publications,',
    'Quick Enquiry from Website Visitor:',
    `Category: ${data.role}`,
    `${orgLabel}: ${data.organizationName.trim()}`,
    `Name: ${data.name.trim()}`,
    `Phone Number: ${data.phone.trim()}`,
    'Please connect with us to share catalogue & partnership details.',
    'Thank you.',
  ].join('\n');
}

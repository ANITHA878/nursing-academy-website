import ServiceDetailTemplate from '../components/ServiceDetailTemplate';
import { SERVICES } from '../data/siteData';

export default function TncneHoursPage() {
  const service = SERVICES.find((s) => s.id === 'tncne-hours');

  return (
    <ServiceDetailTemplate
      service={service}
      seoTitle="TNCNE Hours & Renewal Guidance | ADR Academy"
      seoDescription="TNCNE Hours and step-by-step renewal guidance for Tamil Nadu Nurses and Midwives Council registration renewal at ADR Academy."
    />
  );
}

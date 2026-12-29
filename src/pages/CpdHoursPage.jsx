import ServiceDetailTemplate from '../components/ServiceDetailTemplate';
import { SERVICES } from '../data/siteData';

export default function CpdHoursPage() {
  const service = SERVICES.find((s) => s.id === 'cpd-hours');

  return (
    <ServiceDetailTemplate
      service={service}
      seoTitle="CPD Hours for Saudi License Renewal | ADR Academy"
      seoDescription="CPD Hours training and professional development support for Saudi nursing license renewal at ADR Academy. Clear, flexible guidance for working nurses."
    />
  );
}

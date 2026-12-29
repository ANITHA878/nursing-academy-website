import ServiceDetailTemplate from '../components/ServiceDetailTemplate';
import { SERVICES } from '../data/siteData';

export default function SaudiPrometricPage() {
  const service = SERVICES.find((s) => s.id === 'saudi-prometric');

  return (
    <ServiceDetailTemplate
      service={service}
      seoTitle="Saudi Prometric Exam Coaching | ADR Academy"
      seoDescription="Professional Saudi Prometric Exam Coaching for nurses at ADR Academy. Structured exam preparation, practice tests, mock examinations, study materials, and personal guidance."
    />
  );
}

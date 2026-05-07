import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, FileText, Search, CreditCard, Settings } from 'lucide-react';

const servicesData: Record<string, {
  icon: typeof Users;
  title: string;
  items: string[];
}> = {

  'it': {
    icon: Users,
    title: 'IT',
    items: [
      'Development',
      'Testing',
      'Cloud',
      'Data Science',
      'AI/ML Engineer'
    ],
  },

  'non-it': {
    icon: FileText,
    title: 'Non-IT',
    items: [
      'Non Voice',
      'Voice',
      'Process Associate',
      'Medical Coding'
    ],
  },

  'finance': {
    icon: CreditCard,
    title: 'Finance',
    items: [
      'Financial Analyst',
      'Equity Dealer',
      'Portfolio Manager',
      'Stock Market Analyst'
    ],
  },

  'medical': {
    icon: Settings,
    title: 'Medical',
    items: [
      'Nursing'
    ],
  },

};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? servicesData[slug] : null;

  if (!service) {
    return (
      <Layout>
        <div className="container-custom py-20 text-center">
          <h1 className="text-2xl font-bold">Service Not Found</h1>
        </div>
      </Layout>
    );
  }

  const Icon = service.icon;

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-custom max-w-3xl mx-auto">

          <div className="text-center mb-10">
            <Icon className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h1 className="text-3xl font-bold">{service.title} Services</h1>
          </div>

          <div className="bg-card rounded-xl shadow-soft border border-border p-6">
            <ul className="space-y-4 text-lg">
              {service.items.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>
    </Layout>
  );
}
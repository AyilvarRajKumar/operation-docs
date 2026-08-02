import { BookOpen, Scale, Settings, DollarSign, CheckCircle } from 'lucide-react';
import FadeContent from '@/components/FadeContent';

interface WelcomePageProps {
  onNavigate: (path: string) => void;
}

const sections = [
  {
    icon: Scale,
    title: 'CLO - Legal',
    description: 'Company incorporation, IP protection, data privacy, employment laws, contracts, and compliance',
    path: '01-CLO-Legal/README.md',
    color: 'text-blue-400',
  },
  {
    icon: Settings,
    title: 'COO - Operations',
    description: 'Startup registration, licenses, technology infrastructure, compliance, HR, and procurement',
    path: '02-COO-Operations/README.md',
    color: 'text-green-400',
  },
  {
    icon: DollarSign,
    title: 'CFO - Finance',
    description: 'Banking, taxation, accounting, fundraising readiness, government incentives, and projections',
    path: '03-CFO-Finance/README.md',
    color: 'text-yellow-400',
  },
  {
    icon: CheckCircle,
    title: 'Pre-Fundraising Checklist',
    description: 'Master checklist, cost estimation, and timeline roadmap for fundraising preparation',
    path: '04-Pre-Fundraising-Checklist/README.md',
    color: 'text-purple-400',
  },
];

export default function WelcomePage({ onNavigate }: WelcomePageProps) {
  return (
    <FadeContent triggerKey="welcome" blur={true} duration={0.7} className="w-full max-w-4xl mx-auto px-8 py-16">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <BookOpen className="h-12 w-12 text-neutral-400" />
        </div>
        <h1 className="text-3xl font-bold text-neutral-100 mb-3">
          Operation Documentation
        </h1>
        <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
          Comprehensive pre-fundraising operational documentation for Indian EdTech startups.
          Navigate through the sections below or use the sidebar to browse all documents.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.path}
              onClick={() => onNavigate(section.path)}
              className="text-left p-5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`h-5 w-5 ${section.color}`} />
                <h2 className="text-base font-semibold text-neutral-200 group-hover:text-white transition-colors">
                  {section.title}
                </h2>
              </div>
              <p className="text-sm text-neutral-500 group-hover:text-neutral-400 transition-colors">
                {section.description}
              </p>
            </button>
          );
        })}
      </div>
    </FadeContent>
  );
}

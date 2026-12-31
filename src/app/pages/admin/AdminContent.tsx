import { useState } from 'react';
import { ChevronLeft, FileText, Calendar, Award, Megaphone, Image } from 'lucide-react';
import AdminBlogSection from './sections/AdminBlogSection';
import AdminEventsSection from './sections/AdminEventsSection';
import AdminCaseStudiesSection from './sections/AdminCaseStudiesSection';
import AdminMarqueeSection from './sections/AdminMarqueeSection';
import AdminLogosSection from './sections/AdminLogosSection';
import AdminTestimonialsSection from './sections/AdminTestimonialsSection';

type Tab = 'blog' | 'events' | 'case-studies' | 'marquee' | 'logos' | 'testimonials';

const TABS: { id: Tab; label: string; icon: typeof FileText }[] = [
  { id: 'blog', label: 'Blog', icon: FileText },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'case-studies', label: 'Case Studies', icon: FileText },
  { id: 'marquee', label: 'Marquee', icon: Megaphone },
  { id: 'logos', label: 'Client Logos', icon: Image },
  { id: 'testimonials', label: 'Testimonials', icon: Award },
];

export default function AdminContent() {
  const [tab, setTab] = useState<Tab>('blog');

  return (
    <div className="space-y-6 p-6">
      <a href="/admin" className="inline-flex items-center gap-1 text-sm">
        <ChevronLeft className="h-4 w-4" />
        Back to Admin
      </a>

      <div className="flex flex-wrap gap-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className="inline-flex items-center gap-2 rounded border px-3 py-2 text-sm"
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === 'blog' && <AdminBlogSection />}
      {tab === 'events' && <AdminEventsSection />}
      {tab === 'case-studies' && <AdminCaseStudiesSection />}
      {tab === 'marquee' && <AdminMarqueeSection />}
      {tab === 'logos' && <AdminLogosSection />}
      {tab === 'testimonials' && <AdminTestimonialsSection />}
    </div>
  );
}

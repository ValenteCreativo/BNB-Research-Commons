import { ReactNode } from 'react';

interface SectionProps {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export default function Section({ title, description, children, className = '' }: SectionProps) {
  return (
    <section className={`py-16 ${className}`}>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-bnb-yellow mb-4">{title}</h2>
        {description && (
          <p className="text-neutral-300 text-lg leading-relaxed mb-8">{description}</p>
        )}
        {children}
      </div>
    </section>
  );
}

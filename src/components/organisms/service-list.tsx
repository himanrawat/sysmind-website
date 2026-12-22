import Image from 'next/image';
import { ButtonLink } from '../atoms/button-link';
import { FloatingCard } from '../molecules/floating-card';
import type { InfoRowItem } from '../molecules/info-row';
import type { NavItem } from '../molecules/nav-links';
import { SectionHeading } from '../molecules/section-heading';

export type Service = {
  title: string;
  description: string;
};

type ServiceListProps = {
  id: string;
  title: string;
  lead: string;
  action: NavItem;
  image: { src: string; alt: string };
  highlight: InfoRowItem;
  services: readonly Service[];
};

/** Heading, action and photo on the left; a divided list of services on the right. */
export function ServiceList({
  id,
  title,
  lead,
  action,
  image,
  highlight,
  services,
}: ServiceListProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-6">
      <div className="mx-auto grid max-w-310 gap-12 px-6 py-24 md:grid-cols-[5fr_7fr] md:gap-16 md:py-32">
        <div className="md:sticky md:top-12 md:self-start">
          <SectionHeading id={headingId} title={title} lead={lead} />
          <div className="mt-8">
            <ButtonLink href={action.href} variant="quiet">
              {action.label}
            </ButtonLink>
          </div>
          <div
            data-reveal="photo"
            className="relative mt-10 aspect-[4/3] overflow-hidden rounded-card"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[center_30%]"
            />
            <div className="absolute bottom-5 left-5">
              <FloatingCard items={[highlight]} />
            </div>
          </div>
        </div>
        <ul className="border-t border-line">
          {services.map((service) => (
            <li
              key={service.title}
              className="grid gap-2 border-b border-line py-8 md:grid-cols-[2fr_3fr] md:gap-6 md:py-10"
            >
              <h3 className="font-display text-2xl leading-snug tracking-[-0.02em]">
                {service.title}
              </h3>
              <p className="leading-relaxed text-muted md:pt-1">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

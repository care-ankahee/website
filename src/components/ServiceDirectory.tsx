import Link from 'next/link';
import { Brain, Building2, HeartHandshake, UsersRound, type LucideIcon } from 'lucide-react';
import { services } from '@/data/services';
import styles from './ServiceDirectory.module.css';

const serviceIcons: Record<string, LucideIcon> = {
  'individual-therapy': Brain,
  'couples-therapy': HeartHandshake,
  'employee-wellbeing': Building2,
  workshops: UsersRound,
};

export default function ServiceDirectory() {
  return (
    <ul className={styles.list}>
      {services.map(({ slug, title, summary }) => {
        const Icon = serviceIcons[slug];
        return (
          <li key={slug} id={slug === 'employee-wellbeing' ? 'employee-assistance' : slug}>
            <Link href={`/services/${slug}`} className={styles.link}>
              <span className={styles.serviceIcon} aria-hidden="true">
                <Icon size={23} strokeWidth={1.8} />
              </span>
              <div className={styles.copy}>
                <h3>{title}</h3>
                <p>{summary}</p>
              </div>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 11h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

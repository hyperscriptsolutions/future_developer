import { SITE } from '../config/site';
import type { CourseItem } from '../data/courses';
import type { FaqItem } from '../data/faqs';
import type { Crumb } from '../components/Breadcrumbs.astro';

export function buildBreadcrumbSchema(crumbs: Crumb[]): Record<string, unknown> {
  const base = SITE.url.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: c.label,
      ...(c.href ? { item: `${base}${c.href}` } : {}),
    })),
  };
}

export function buildFaqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer.replace(/<!--[\s\S]*?-->/g, '').trim(),
      },
    })),
  };
}

export function buildCourseSchema(course: CourseItem): Record<string, unknown> {
  const base = SITE.url.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.shortDescription,
    url: `${base}/courses/${course.slug}/`,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE.name,
      sameAs: base,
    },
    educationalLevel: course.classRange,
  };
}

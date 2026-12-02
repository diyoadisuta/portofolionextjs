export interface HeroContent {
  badge: string;
  firstName: string;
  lastName: string;
  subtitle: string;
  bio: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  photoUrl: string;
  statusText: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface TimelineItem {
  type: 'experience' | 'education';
  year: string;
  title: string;
  place: string;
  description: string;
}

export interface AboutContent {
  heading: string;
  subtitle: string;
  bioTitle: string;
  bioParagraphs: string[];
  creativeSkills: SkillItem[];
  technicalSkills: SkillItem[];
  timelineHeading: string;
  timelineItems: TimelineItem[];
}

export type ServiceIconKey =
  | 'box'
  | 'palette'
  | 'layout'
  | 'target'
  | 'bulb'
  | 'pen';

export interface ServiceItem {
  title: string;
  description: string;
  features: string[];
  iconKey: ServiceIconKey;
  color: string;
}

export interface ServicesContent {
  heading: string;
  subtitle: string;
  items: ServiceItem[];
}

export type ContactIconKey = 'email' | 'phone' | 'globe' | 'github' | 'instagram';

export interface ContactChannel {
  title: string;
  value: string;
  link: string;
  iconKey: ContactIconKey;
}

export interface AvailabilityItem {
  text: string;
  color: 'emerald' | 'purple' | 'amber' | 'rose';
}

export interface ContactContent {
  heading: string;
  subtitle: string;
  channels: ContactChannel[];
  availabilityTitle: string;
  availabilityItems: AvailabilityItem[];
}

export interface SocialLink {
  label: string;
  url: string;
  iconKey: ContactIconKey;
}

export interface FooterContent {
  brandName: string;
  description: string;
  socialLinks: SocialLink[];
  footnote: string;
}

export interface GitHubConfig {
  username: string;
  heading: string;
  subtitle: string;
  badgeText: string;
}

export interface RepoOverride {
  repo_name: string;
  title_override?: string | null;
  description_override?: string | null;
  topics_override?: string[] | null;
  custom_category?: string | null;
  featured: boolean;
  excluded: boolean;
  sort_order?: number;
}

export type GalleryCategory =
  | 'Packaging'
  | 'Label & Etiket'
  | 'Marketing'
  | 'Branding';

export interface GalleryItem {
  id: string;
  name: string;
  image_url: string;
  storage_path?: string | null;
  category: GalleryCategory | string;
  sort_order: number;
}

export interface SiteContent {
  hero: HeroContent;
  about: AboutContent;
  services: ServicesContent;
  contact: ContactContent;
  footer: FooterContent;
  githubConfig: GitHubConfig;
  repoOverrides: RepoOverride[];
  galleryItems: GalleryItem[];
}

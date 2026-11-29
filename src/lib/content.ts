import yaml from 'yaml';

import heroYaml from '../content/hero.yaml?raw';
import practiceYaml from '../content/practice-areas.yaml?raw';
import careerYaml from '../content/career-log.yaml?raw';
import faqYaml from '../content/faq.yaml?raw';
import contactYaml from '../content/contact.yaml?raw';
import errorYaml from '../content/error-pages.yaml?raw';
import offTheClockYaml from '../content/off-the-clock.yaml?raw';
import animationLabYaml from '../content/animation-lab.yaml?raw';
import writingYaml from '../content/writing.yaml?raw';

export interface HeroContent {
  name: string;
  title: string;
  tagline: string;
  status: string;
  bio: string;
  short_tagline: string;
  meta_description: string;
  signal_sentence: string;
}

export interface PracticeArea {
  slug: string;
  name: string;
  status: 'operational' | 'maintenance' | 'archived';
  years: string;
  sparkline: number[];
  tools: string[];
  recent: string;
  recent_link?: string;
  lead: string;
  expanded: string;
}

export interface CareerEntry {
  version: string;
  kind?: 'volunteer';
  period: string;
  role: string;
  title_arc?: string;
  employer: string;
  location?: string;
  summary: string;
}

export interface FaqContent {
  intro: string;
  faqs: { q: string; a: string; image?: string }[];
}

export interface OffTheClockContent {
  intro: string;
  certified: string[];
  volunteer: {
    org: string;
    role: string;
    period: string;
    body: string;
  };
  elsewhere: string;
}

export interface ContactContent {
  primary_email: string;
  links: { label: string; href: string; value: string; kind?: 'email' }[];
  location: string;
  availability: string;
  humans_txt: string;
  security_txt: string;
}

export interface ErrorPagesContent {
  '404': { headline: string; body: string; actions: { label: string; href: string }[] };
  '500': { headline: string; body: string; actions: { label: string; href: string }[] };
}

export type AnimationLabOptionKey = 'ambient' | 'scroll' | 'signal' | 'hover' | 'type' | 'traces';

export interface AnimationLabContent {
  title: string;
  description: string;
  controls_label: string;
  options: {
    key: AnimationLabOptionKey;
    label: string;
    description: string;
    default_enabled: boolean;
  }[];
}

export interface WritingContent {
  index: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    heading_empty: string;
    intro: string;
    published_label: string;
    in_flight_label: string;
    closing: string;
    closing_quote: string;
    back: string;
  };
  post: {
    kicker: string;
    date: string;
    duration: string;
    impact: string;
    systems: string;
    draft_notice: string;
    back: string;
  };
}

const heroData = yaml.parse(heroYaml) as HeroContent;
const practiceData = yaml.parse(practiceYaml) as { areas: PracticeArea[] };
const careerData = yaml.parse(careerYaml) as { entries: CareerEntry[] };
const faqData = yaml.parse(faqYaml) as FaqContent;
const contactData = yaml.parse(contactYaml) as ContactContent;
const errorData = yaml.parse(errorYaml) as ErrorPagesContent;
const offTheClockData = yaml.parse(offTheClockYaml) as OffTheClockContent;
const animationLabData = yaml.parse(animationLabYaml) as AnimationLabContent;
const writingData = yaml.parse(writingYaml) as WritingContent;

export const loadHero = async (): Promise<HeroContent> => heroData;
export const loadPracticeAreas = async (): Promise<PracticeArea[]> => practiceData.areas;
export const loadCareer = async (): Promise<CareerEntry[]> => careerData.entries;
export const loadFaq = async (): Promise<FaqContent> => faqData;
export const loadContact = async (): Promise<ContactContent> => contactData;
export const loadErrorPages = async (): Promise<ErrorPagesContent> => errorData;
export const loadOffTheClock = async (): Promise<OffTheClockContent> => offTheClockData;
export const loadAnimationLab = async (): Promise<AnimationLabContent> => animationLabData;
export const loadWriting = async (): Promise<WritingContent> => writingData;

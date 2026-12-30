import emblemLogo from '../assets/images/Bilal Interior Design Emblem.png';
import heroLivingImg from '../assets/images/hero_ivory_living_1798352147504.jpg';
import aboutStudioImg from '../assets/images/about_ivory_studio_1798352147962.jpg';
import projectLivingImg from '../assets/images/project_living_ivory_1798352148433.jpg';
import projectKitchenImg from '../assets/images/project_kitchen_ivory_1798352149383.jpg';
import projectBedroomImg from '../assets/images/project_bedroom_ivory_1798352149226.jpg';
import projectOfficeImg from '../assets/images/project_office_ivory_1798352149838.jpg';

export { emblemLogo, heroLivingImg, aboutStudioImg };

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
}

export const services: ServiceItem[] = [
  {
    number: '01',
    id: 'residential',
    title: 'Residential',
    description:
      'Refined living rooms, kitchens, bedrooms, and full-home interiors composed for quiet comfort and enduring character.',
    highlights: ['Full Home Interiors', 'Bespoke Joinery', 'Furniture & Styling'],
    image: '/assets/aistudio/ave-25-cottage-studio-apartment_671dd356.jpg',
  },
  {
    number: '02',
    id: 'commercial',
    title: 'Commercial',
    description:
      'Polished offices, studios, and client-facing interiors shaped to express brand clarity and effortless hospitality.',
    highlights: ['Executive Offices', 'Reception & Lounges', 'Boutique Retail'],
    image: '/assets/aistudio/office-workspace_thumbnail_63e85e16.jpg',
  },
  {
    number: '03',
    id: 'space-planning',
    title: 'Space Planning',
    description:
      'Measured architectural layouts that maximize daylight, circulation, storage, and balanced spatial proportion.',
    highlights: ['Functional Zoning', 'Furniture Layouts', 'Lighting Flow'],
    image: '/assets/aistudio/istockphoto-2157001245-612x612_5ef72b5f.jpg',
  },
  {
    number: '04',
    id: '3d-visualization',
    title: '3D Visualization',
    description:
      'Photorealistic material, lighting, and furniture previews so every finish and proportion feels certain before build.',
    highlights: ['Realistic Renders', 'Material Boards', 'Daylight Studies'],
    image: '/assets/aistudio/images_60e9942a.jfif',
  },
  {
    number: '05',
    id: 'turnkey-solutions',
    title: 'Turnkey Solutions',
    description:
      'Seamless end-to-end delivery covering procurement, site supervision, skilled craftsmanship, and final handover.',
    highlights: ['Concept to Handover', 'Quality Supervision', 'Final Styling'],
    image: '/assets/aistudio/images__3__2e2a0481.jfif',
  },
];

export type ProjectCategory = 'All' | 'Living Rooms' | 'Kitchens' | 'Bedrooms' | 'Offices';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'All'>;
  title: string;
  summary: string;
  image: string;
  materials: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'living-rooms',
    category: 'Living Rooms',
    title: 'Warm Ivory Living Room',
    summary:
      'Layered linen seating, honed travertine surfaces, and matte charcoal framing anchored by generous natural light.',
    image: projectLivingImg,
    materials: 'Travertine · Linen · Smoked Oak',
  },
  {
    id: 'kitchens',
    category: 'Kitchens',
    title: 'Sculptural Minimalist Kitchen',
    summary:
      'Fluted pale oak cabinetry paired with a honed beige waterfall island and discreet brushed champagne hardware.',
    image: projectKitchenImg,
    materials: 'Quartzite · Fluted Oak · Champagne Brass',
  },
  {
    id: 'bedrooms',
    category: 'Bedrooms',
    title: 'Serene Primary Suite',
    summary:
      'Tactile organic linens, an upholstered ivory headboard wall, and warm ceramic lighting designed for rest.',
    image: projectBedroomImg,
    materials: 'Organic Linen · Walnut · Wool Bouclé',
  },
  {
    id: 'offices',
    category: 'Offices',
    title: 'Tailored Executive Study',
    summary:
      'Built-in limewash shelving with warm recessed illumination paired with a bespoke charcoal and oak writing desk.',
    image: projectOfficeImg,
    materials: 'Limewash Plaster · Charcoal Matte · Leather',
  },
];

export const aboutFeatures = [
  {
    title: 'Timeless Materiality',
    detail: 'Natural stone, woven linens, warm timber, and brushed champagne accents selected to age with grace.',
  },
  {
    title: 'Proportion & Light',
    detail: 'Every layout begins with circulation, natural daylight, and calm architectural balance.',
  },
  {
    title: 'Detail-Led Execution',
    detail: 'Close coordination from concept sketches and 3D previews through final styling on site.',
  },
  {
    title: 'Client-Centered Process',
    detail: 'Clear milestones, transparent guidance, and spaces tailored around how you live and work.',
  },
];

export const statSlots = [
  {
    value: '—',
    label: 'Years of Experience',
    note: 'Add verified studio tenure',
  },
  {
    value: '—',
    label: 'Completed Projects',
    note: 'Add residential & commercial total',
  },
  {
    value: '—',
    label: 'Client Satisfaction',
    note: 'Add verified handover rating',
  },
];

export const testimonialSlots = [
  {
    projectType: 'Residential · Living Room',
    message:
      'Verified client review placeholder. Replace this slot with a homeowner quote after project handover.',
    attribution: 'Client Name · Location',
  },
  {
    projectType: 'Residential · Kitchen & Dining',
    message:
      'Verified client review placeholder. Replace this slot with feedback from a kitchen or full-home renovation.',
    attribution: 'Client Name · Location',
  },
  {
    projectType: 'Commercial · Executive Office',
    message:
      'Verified client review placeholder. Replace this slot with a commercial client endorsement when available.',
    attribution: 'Client Name · Company',
  },
];

export const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

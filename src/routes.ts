export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/services', label: 'Our Services', pageFile: 'OurServicesPage' },
  { path: '/projects', label: 'Projects', pageFile: 'ProjectsPage' },
  { path: '/galleries', label: 'Galleries', pageFile: 'GalleriesPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];

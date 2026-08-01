export interface NavigationItem {
  title: string;
  href: string;
  description?: string;
  icon?: string;
}

export interface NavigationMenu {
  title: string;
  href: string;
  mega?: boolean;
  items?: NavigationItem[];
}
export type Sidebar = {
  label: string;
  badge?: string | number;
  icon?: string | null;
  subItems?: (Sidebar & { id: number; link: string })[];
};

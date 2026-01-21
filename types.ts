
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}


export type Page = 'landing' | 'chat' | 'goo-meter';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'character';
}

export type BadgeId = 'brainy' | 'creative' | 'hero';

export interface Badge {
  id: BadgeId;
  name: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}


import { Badge } from './types.ts';
import { BrainySlimeIcon, CreativeSlimeIcon, HeroSlimeIcon } from './components/icons.tsx';

export const BADGES: Record<string, Badge> = {
  brainy: {
    id: 'brainy',
    name: 'Brainy Slime',
    description: 'Awarded for asking smart questions!',
    icon: BrainySlimeIcon,
  },
  creative: {
    id: 'creative',
    name: 'Creative Slime',
    description: 'Awarded for using your imagination!',
    icon: CreativeSlimeIcon,
  },
  hero: {
    id: 'hero',
    name: 'Hero Slime',
    description: 'Awarded for completing a chat!',
    icon: HeroSlimeIcon,
  },
};

export const BOOK_SUGGESTIONS: string[] = [
  "Harry Potter and the Sorcerer's Stone by J.K. Rowling",
  "The Lion, the Witch and the Wardrobe by C.S. Lewis",
  "Matilda by Roald Dahl",
  "Where the Wild Things Are by Maurice Sendak",
  "The Cat in the Hat by Dr. Seuss",
  "Percy Jackson & The Olympians: The Lightning Thief by Rick Riordan",
  "Charlotte's Web by E.B. White",
  "A Wrinkle in Time by Madeleine L'Engle",
  "The Hobbit by J.R.R. Tolkien",
  "Wonder by R.J. Palacio"
];

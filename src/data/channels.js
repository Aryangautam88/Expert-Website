import { MessageCircle, Send, UsersRound } from 'lucide-react';

// Enter the WhatsApp number with country code, digits only. Leave blank until chat is available.
const whatsappNumber = '';
const telegram = 'shenronglobal';
const facebook = 'https://www.facebook.com/share/1CBibLcXp8/?mibextid=wwXIfr';

export const channels = [
  [Send, 'Telegram', '@' + telegram, 'https://t.me/' + telegram],
  [MessageCircle, 'WhatsApp chat', whatsappNumber ? 'Chat with the team' : 'Coming soon', whatsappNumber && 'https://wa.me/' + whatsappNumber],
  [UsersRound, 'Facebook', 'Shenron Global', facebook],
];

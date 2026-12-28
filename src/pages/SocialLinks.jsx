import { ArrowUpRight } from 'lucide-react';
import { channels } from '../data/channels';

export function SocialLinks({ compact = false }) {
  return channels.filter(channel => channel[3]).map(([Icon, name, detail, url]) => {
    const label = url ? name : name + ' · ' + detail;
    return <a key={name} href={url || undefined} aria-disabled={!url}
      target={url ? '_blank' : undefined} rel="noopener noreferrer"
      title={label} aria-label={compact ? label : undefined}>
      <Icon size={compact ? 18 : 24} aria-hidden="true" />
      {!compact && <><span><strong>{name}</strong>{detail}</span>{url && <ArrowUpRight aria-hidden="true" />}</>}
    </a>;
  });
}

import React from 'react';

const disciplines = [
  'Video Editing', 'Videography', 'Graphic Design', 'Emerging Tech',
  'Web Development', 'Software Engineering',
];

function MarqueeGroup({ items, hidden = false }: { items: string[]; hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <span className="marquee-item" key={`${item}-${index}`}>
          {item}<span className="marquee-dot" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export function TextMarquee() {
  return (
    <div className="text-marquees">
      <div className="sr-only">
        <ul>{disciplines.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="text-marquee marquee-disciplines" aria-hidden="true">
        <div className="marquee-track">
          <MarqueeGroup items={disciplines} />
          <MarqueeGroup items={disciplines} hidden />
        </div>
      </div>
    </div>
  );
}

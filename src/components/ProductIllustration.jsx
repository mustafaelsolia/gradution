import React from 'react';

const icons = {
  'oil-filter': '⛽',
  'brake-pad': '🛑',
  battery: '🔋',
  shock: '🛞',
  headlight: '💡',
  tire: '⚙️'
};

export default function ProductIllustration({ type }) {
  return (
    <div className="product-illustration" aria-hidden="true">
      <span>{icons[type] ?? '🔧'}</span>
    </div>
  );
}

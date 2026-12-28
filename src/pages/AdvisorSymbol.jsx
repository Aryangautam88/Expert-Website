import { ArrowUpRight } from 'lucide-react';

export function AdvisorSymbol({ product }) {
  return <span className="advisor-symbol" data-market={product.id} aria-hidden="true"/>;
}

export function AdvisorHeading({ product }) {
  return <div className="advisor-heading">
    <AdvisorSymbol product={product}/>
    <div>
      <span className="imprint">{product.market}</span>
      <h3><a href={'#'+product.id}>{product.name} <ArrowUpRight size={18}/></a></h3>
    </div>
  </div>;
}

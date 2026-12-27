import { LinkButton } from '../ui/kit';
import { Tozy } from '../mascot/Tozy';

export const Missing = () => (
  <section className="missing center"><Tozy pose="exploring" /><h1>We can’t find that page</h1><p className="lead">The address may have changed, or it may have a typing mistake.</p><LinkButton href="/">Go to the home page</LinkButton></section>);

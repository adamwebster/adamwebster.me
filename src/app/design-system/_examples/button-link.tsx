import { buttonStyles } from '@/design-system';

export default function ButtonLink() {
  return (
    <a href="#main" className={buttonStyles({ variant: 'secondary' })}>
      A link that looks like a button
    </a>
  );
}

import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl justify-between px-6 py-6 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <a href={site.github} className="hover:text-foreground">
          GitHub
        </a>
      </div>
    </footer>
  );
}

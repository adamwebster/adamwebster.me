export const BASE = '/design-system/';

const page = (slug: string, label: string) => ({
  href: slug ? `${BASE}${slug}/` : BASE,
  label,
});

export const SECTIONS = [
  {
    title: 'Guides',
    items: [
      page('', 'Introduction'),
      page('theming', 'Theming'),
      page('all', 'All components'),
    ],
  },
  {
    title: 'Actions and forms',
    items: [
      page('button', 'Button'),
      page('field', 'Field'),
      page('input', 'Input'),
      page('textarea', 'Textarea'),
      page('select', 'Select'),
      page('date-picker', 'DatePicker'),
      page('number-input', 'NumberInput'),
      page('checkbox', 'Checkbox'),
    ],
  },
  {
    title: 'Layout and navigation',
    items: [
      page('card', 'Card'),
      page('disclosure', 'Disclosure'),
      page('dialog', 'Dialog'),
      page('nav', 'Nav'),
      page('theme-toggle', 'ThemeToggle'),
    ],
  },
  {
    title: 'Data',
    items: [page('table', 'Table'), page('pagination', 'Pagination')],
  },
  {
    title: 'States',
    items: [
      page('empty-state', 'EmptyState'),
      page('error-state', 'ErrorState'),
      page('skeleton', 'Skeleton'),
    ],
  },
];

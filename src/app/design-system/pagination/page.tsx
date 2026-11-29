import type { Metadata } from 'next';
import {
  C,
  DocPage,
  Example,
  Notes,
  Props,
  Section,
  type Prop,
} from '../_docs/Docs';
import PaginationBasic from '../_examples/pagination-basic';

export const metadata: Metadata = { title: 'Pagination' };

const PROPS_0: Prop[] = [
  ['page', 'number', 'required', 'The current page, counted from zero.'],
  ['pageSize', 'number', 'required', 'Rows on each page.'],
  ['total', 'number', 'required', 'Rows in all.'],
  [
    'onChange',
    '(page: number) => void',
    'required',
    'Called with the page to show.',
  ],
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
];

export default function Page() {
  return (
    <DocPage
      title="Pagination"
      summary="Shows which rows are visible and moves between pages."
      imports="Pagination"
    >
      <Section title="Examples">
        <Example file="pagination-basic">
          <PaginationBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>It only counts and reports. Slice your rows yourself.</>,
            <>
              If filtering can shrink the list, keep <C>page</C> within range
              before passing it in.
            </>,
            <>The row count is announced politely when it changes.</>,
            <>
              Its buttons are secondary buttons and follow the button tokens.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>Pagination takes only these props.</p>
        <Props of="Pagination" rows={PROPS_0} />
      </Section>
    </DocPage>
  );
}

import type { Metadata } from 'next';
import {
  C,
  DocPage,
  Example,
  Notes,
  Props,
  Section,
  Tokens,
  type Prop,
  type Token,
} from '../_docs/Docs';
import TableSortable from '../_examples/table-sortable';
import TableCompact from '../_examples/table-compact';

export const metadata: Metadata = { title: 'Table' };

const PROPS_0: Prop[] = [
  [
    'caption',
    'string',
    'required',
    'Describes the table to screen readers. It is not shown.',
  ],
  [
    'compact',
    'boolean',
    'false',
    'Tight rows, no side padding and no hover colour.',
  ],
  ['className', 'string', '—', 'Added to the table element.'],
  ['children', 'ReactNode', '—', 'The thead and tbody.'],
];

const PROPS_1: Prop[] = [
  ['onSort', '() => void', 'required', 'Called when the heading is pressed.'],
  [
    'direction',
    "'ascending' | 'descending'",
    '—',
    'Set only on the sorted column.',
  ],
  ['children', 'ReactNode', '—', 'The heading text.'],
];

const TOKENS: Token[] = [
  ['--table-font-size', '0.875rem', 'Text size'],
  ['--table-padding-x', '1rem', 'Cell side padding (not compact)'],
  ['--table-padding-y', '0.75rem', 'Cell top and bottom padding (not compact)'],
  ['--table-row-hover', 'a faint accent', 'Row colour on hover'],
];

export default function Page() {
  return (
    <DocPage
      title="Table"
      summary="Rows and columns of data, with optional sorting headings."
      imports="Table, SortHeader"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Sortable</h3>
        <p>
          The table does not sort anything itself. Sort your rows and tell the
          heading the direction.
        </p>
        <Example file="table-sortable">
          <TableSortable />
        </Example>
        <h3 className="pt-2 font-semibold">Compact</h3>
        <p>For a small table inside other content.</p>
        <Example file="table-compact">
          <TableCompact />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              Write ordinary <C>th</C> and <C>td</C> elements; they are styled
              for you.
            </>,
            <>
              A wide table scrolls sideways inside its own space. You can also
              hide columns on small screens with classes such as{' '}
              <C>hidden sm:table-cell</C>.
            </>,
            <>
              While it scrolls, that space can be focused, so the arrow keys
              work, and is named by the caption.
            </>,
            <>
              The direction is shown with an arrow and set as <C>aria-sort</C>.
            </>,
            <>
              For a framed table, put it in a flush <C>Card</C> with{' '}
              <C>overflow-hidden</C>.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <h3 className="pt-2 font-semibold">Table</h3>
        <p>
          Other <C>table</C> attributes are passed through.
        </p>
        <Props of="Table" rows={PROPS_0} />
        <h3 className="pt-2 font-semibold">SortHeader</h3>
        <p>
          A <C>th</C> with a button inside. Other cell attributes are passed
          through.
        </p>
        <Props of="SortHeader" rows={PROPS_1} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}

import { Field, Select } from '@/design-system';

const HOURS = Array.from({ length: 24 }, (_, hour) => ({
  value: String(hour),
  label: `${String(hour).padStart(2, '0')}:00`,
}));

export default function SelectLong() {
  return (
    <Field label="Hour" className="max-w-40">
      <Select options={HOURS} defaultValue="12" />
    </Field>
  );
}

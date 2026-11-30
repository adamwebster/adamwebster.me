import { Field, NumberInput } from '@/design-system';

export default function NumberInputBasic() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Guests" hint="From 1 to 8.">
        <NumberInput name="guests" defaultValue={2} min={1} max={8} />
      </Field>
      <Field label="Hours" hint="In half hours.">
        <NumberInput defaultValue={1.5} min={0} step={0.5} />
      </Field>
    </div>
  );
}

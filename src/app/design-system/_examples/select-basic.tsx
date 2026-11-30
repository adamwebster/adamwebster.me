import { Field, Select } from '@/design-system';

const PLANS = [
  { value: 'starter', label: 'Starter' },
  { value: 'team', label: 'Team' },
  { value: 'business', label: 'Business' },
  { value: 'enterprise', label: 'Enterprise (ask us)', disabled: true },
];

export default function SelectBasic() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Plan">
        <Select name="plan" options={PLANS} defaultValue="team" />
      </Field>
      <Field label="With a placeholder" hint="Type a letter to jump to it.">
        <Select options={PLANS} defaultValue="" placeholder="Choose a plan" />
      </Field>
    </div>
  );
}

import { Field, Input } from '@/design-system';

export default function InputTypes() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Text">
        <Input placeholder="Placeholder" />
      </Field>
      <Field label="Email">
        <Input type="email" placeholder="name@example.com" />
      </Field>
      <Field label="Search">
        <Input type="search" />
      </Field>
      <Field label="Read only">
        <Input readOnly value="demo@example.com" />
      </Field>
    </div>
  );
}

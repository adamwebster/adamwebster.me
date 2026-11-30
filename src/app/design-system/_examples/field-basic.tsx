import { Field, Input } from '@/design-system';

export default function FieldBasic() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Name">
        <Input name="name" />
      </Field>
      <Field label="Phone" hint="Only used about your booking.">
        <Input name="phone" type="tel" />
      </Field>
      <Field label="Search" quiet>
        <Input type="search" placeholder="Company or email" />
      </Field>
    </div>
  );
}

import { Field, Textarea } from '@/design-system';

export default function TextareaBasic() {
  return (
    <Field label="Notes (optional)">
      <Textarea rows={3} />
    </Field>
  );
}

'use client';

import { useState } from 'react';
import { DatePicker, Field } from '@/design-system';

export default function DatePickerBasic() {
  const [date, setDate] = useState('');

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Date" hint={date ? `Value: ${date}` : 'Nothing chosen.'}>
        <DatePicker value={date} onChange={setDate} />
      </Field>
      <Field label="Within a range">
        <DatePicker
          defaultValue="2027-03-15"
          min="2027-03-10"
          max="2027-04-20"
        />
      </Field>
    </div>
  );
}

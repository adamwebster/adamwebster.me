'use client';

import { useState } from 'react';
import { Button, Field, Input } from '@/design-system';

export default function FieldValidation() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={event => {
        event.preventDefault();
        setError(
          email.includes('@') ? '' : 'Enter an email address with an @.',
        );
      }}
    >
      <Field label="Email" hint="Nothing is sent." error={error}>
        <Input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </Field>
      <Button type="submit">Check</Button>
    </form>
  );
}

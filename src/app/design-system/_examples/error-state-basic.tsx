'use client';

import { useState } from 'react';
import { Button, ErrorState } from '@/design-system';

export default function ErrorStateBasic() {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return <Button onClick={() => setFailed(true)}>Simulate a failure</Button>;
  }
  return (
    <ErrorState
      title="We couldn’t load this data"
      action={
        <Button variant="secondary" onClick={() => setFailed(false)}>
          Try again
        </Button>
      }
    >
      Check your connection and try again.
    </ErrorState>
  );
}

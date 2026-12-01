'use client';

import { useState } from 'react';
import { Button, Checkbox, Dialog } from '@/design-system';

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Show filters
      </Button>
      {open && (
        <Dialog
          title="Filters"
          placement="drawer"
          onClose={() => setOpen(false)}
        >
          <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
            <Checkbox label="Active" />
            <Checkbox label="On trial" />
            <Checkbox label="Cancelled" />
          </div>
          <Button onClick={() => setOpen(false)}>Done</Button>
        </Dialog>
      )}
    </>
  );
}

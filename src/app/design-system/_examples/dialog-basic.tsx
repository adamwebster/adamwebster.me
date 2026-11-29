'use client';

import { useState } from 'react';
import { Button, Dialog, Field, Input } from '@/design-system';

export default function DialogBasic() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Add customer</Button>
      {open && (
        <Dialog title="Add customer" onClose={close}>
          <Field label="Company name">
            <Input data-autofocus />
          </Field>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button onClick={close}>Add</Button>
          </div>
        </Dialog>
      )}
    </>
  );
}

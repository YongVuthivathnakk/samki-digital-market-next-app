"use client";

import { Suspense } from "react";
import {
  useDocument,
  useEditDocument,
  type DocumentHandle,
} from "@sanity/sdk-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "@/lib/i18n/context";

interface AddressEditorProps extends DocumentHandle {}

function AddressField({
  handle,
  field,
  labelKey,
  placeholderKey,
}: {
  handle: DocumentHandle;
  field: string;
  labelKey: string;
  placeholderKey?: string;
}) {
  const path = `address.${field}`;
  const { data: value } = useDocument({ ...handle, path });
  const editField = useEditDocument({ ...handle, path });
  const { t } = useTranslation();

  return (
    <div className="space-y-1.5">
      <Label htmlFor={field} className="text-xs text-zinc-500 dark:text-zinc-400">
        {t(labelKey)}
      </Label>
      <Input
        id={field}
        value={(value as string) ?? ""}
        onChange={(e) => editField(e.target.value)}
        placeholder={placeholderKey ? t(placeholderKey) : undefined}
        className="h-9"
      />
    </div>
  );
}

function AddressEditorContent(handle: AddressEditorProps) {
  return (
    <div className="space-y-3">
      <Suspense fallback={<Skeleton className="h-16" />}>
        <AddressField handle={handle} field="name" labelKey="admin.address.fullName" placeholderKey="admin.address.fullNamePlaceholder" />
      </Suspense>
      <Suspense fallback={<Skeleton className="h-16" />}>
        <AddressField handle={handle} field="line1" labelKey="admin.address.line1" placeholderKey="admin.address.line1Placeholder" />
      </Suspense>
      <Suspense fallback={<Skeleton className="h-16" />}>
        <AddressField handle={handle} field="line2" labelKey="admin.address.line2" placeholderKey="admin.address.line2Placeholder" />
      </Suspense>
      <div className="grid grid-cols-2 gap-3">
        <Suspense fallback={<Skeleton className="h-16" />}>
          <AddressField handle={handle} field="city" labelKey="admin.address.city" placeholderKey="admin.address.cityPlaceholder" />
        </Suspense>
        <Suspense fallback={<Skeleton className="h-16" />}>
          <AddressField handle={handle} field="postcode" labelKey="admin.address.postcode" placeholderKey="admin.address.postcodePlaceholder" />
        </Suspense>
      </div>
      <Suspense fallback={<Skeleton className="h-16" />}>
        <AddressField handle={handle} field="country" labelKey="admin.address.country" placeholderKey="admin.address.countryPlaceholder" />
      </Suspense>
    </div>
  );
}

function AddressEditorSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-16" />
      <Skeleton className="h-16" />
      <Skeleton className="h-16" />
      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
      </div>
      <Skeleton className="h-16" />
    </div>
  );
}

export function AddressEditor(props: AddressEditorProps) {
  return (
    <Suspense fallback={<AddressEditorSkeleton />}>
      <AddressEditorContent {...props} />
    </Suspense>
  );
}


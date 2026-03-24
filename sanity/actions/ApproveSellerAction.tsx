import { useCallback, useState } from "react";
import { CheckmarkCircleIcon, CloseCircleIcon } from "@sanity/icons";
import { type DocumentActionDescription, useClient } from "sanity";

export function ApproveSellerAction(
  props: any,
): DocumentActionDescription | null {
  const { id, type, published, draft } = props;
  if (type !== "seller") return null;

  const doc = draft || published;
  const isApproved = doc?.isApproved === true;
  const client = useClient({ apiVersion: "2025-12-05" });
  const [working, setWorking] = useState(false);

  const onHandle = useCallback(async () => {
    setWorking(true);
    try {
      await client.patch(id).set({ isApproved: !isApproved }).commit();
    } finally {
      setWorking(false);
    }
  }, [client, id, isApproved]);

  return {
    label: isApproved ? "Revoke Approval" : "Approve Seller",
    icon: isApproved ? CloseCircleIcon : CheckmarkCircleIcon,
    tone: isApproved ? "critical" : "positive",
    disabled: working,
    onHandle,
  };
}

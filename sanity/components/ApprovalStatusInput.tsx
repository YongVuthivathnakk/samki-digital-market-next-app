"use client";

import { useCallback } from "react";
import { set, type StringInputProps } from "sanity";
import {
  Button,
  Card,
  Flex,
  Stack,
  Text,
  Badge,
  Switch,
} from "@sanity/ui";
import { CheckmarkCircleIcon, CloseCircleIcon } from "@sanity/icons";

export function ApprovalStatusInput(props: StringInputProps) {
  const { value, onChange } = props;
  const status = value ?? "pending";

  const handleApprove = useCallback(() => {
    onChange(set("approved"));
  }, [onChange]);

  const handleReject = useCallback(() => {
    onChange(set("rejected"));
  }, [onChange]);

  const handleToggle = useCallback(() => {
    onChange(set(status === "approved" ? "rejected" : "approved"));
  }, [onChange, status]);

  // Pending state: show Approve / Reject buttons
  if (status === "pending") {
    return (
      <Card padding={4} radius={2} shadow={1} tone="default">
        <Stack space={4}>
          <Flex align="center" gap={2}>
            <Badge tone="caution" fontSize={1} paddingX={2} paddingY={1}>
              Pending Review
            </Badge>
          </Flex>
          <Text size={1} muted>
            This seller is awaiting approval. Review their store details before
            deciding.
          </Text>
          <Flex gap={3}>
            <Button
              icon={CheckmarkCircleIcon}
              text="Approve"
              tone="positive"
              onClick={handleApprove}
            />
            <Button
              icon={CloseCircleIcon}
              text="Reject"
              tone="critical"
              mode="ghost"
              onClick={handleReject}
            />
          </Flex>
        </Stack>
      </Card>
    );
  }

  // Approved / Rejected: show status badge + toggle switch
  const isApproved = status === "approved";
  return (
    <Card
      padding={4}
      radius={2}
      shadow={1}
      tone={isApproved ? "positive" : "critical"}
    >
      <Flex align="center" justify="space-between">
        <Flex align="center" gap={3}>
          <Badge
            tone={isApproved ? "positive" : "critical"}
            fontSize={1}
            paddingX={2}
            paddingY={1}
          >
            {isApproved ? "Approved" : "Rejected"}
          </Badge>
          <Text size={1} muted>
            {isApproved
              ? "This seller can list products and receive orders."
              : "This seller has been rejected and cannot operate."}
          </Text>
        </Flex>
        <Switch checked={isApproved} onChange={handleToggle} />
      </Flex>
    </Card>
  );
}

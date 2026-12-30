import * as React from "react";
import { AcceptInvitationClient } from "@/components/settings/accept-invitation-client";
import { requireAuthenticatedAppContext } from "@/lib/workspace-context";

async function AcceptInvitationPageContent() {
  const { session } = await requireAuthenticatedAppContext();
  return <AcceptInvitationClient userEmail={session.user.email} />;
}

export default function AcceptInvitationPage() {
  return (
    <React.Suspense fallback={<div className="min-h-[320px]" />}>
      <AcceptInvitationPageContent />
    </React.Suspense>
  );
}

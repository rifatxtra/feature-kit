import NotificationDetailPage from "../../../layouts/components/NotificationDetailPage";
import React from "react";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <NotificationDetailPage id={resolvedParams.id} />;
}


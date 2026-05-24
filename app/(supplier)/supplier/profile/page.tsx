"use client";
import { ProfileForm } from "../../../../src/modules/identity/components/ProfileForm";
import { useMyCompanies } from "../../../../src/modules/company/hooks/useCompany";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Badge } from "../../../../src/shared/components/Badge";
import { Building2 } from "lucide-react";

export default function SupplierProfilePage() {
  const { data } = useMyCompanies();
  const company = (data ?? [])[0];
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Manage your personal information.</p>
      </div>
      <ProfileForm />
      {company && (
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-3">
              <Building2 className="size-4 text-[var(--color-primary)]" /> Business
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{company.name}</div>
                <div className="text-xs text-[var(--color-fg-muted)]">{company.city ?? "—"}</div>
              </div>
              <Badge tone={company.approved ? "success" : "warning"}>
                {company.approved ? "APPROVED" : "PENDING APPROVAL"}
              </Badge>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}

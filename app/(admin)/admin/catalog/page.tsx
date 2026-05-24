"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useCategories, useCreateCategory, useProducts } from "../../../../src/modules/catalog/hooks/useCatalog";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Button } from "../../../../src/shared/components/Button";
import { Input, Textarea } from "../../../../src/shared/components/Input";
import { Modal } from "../../../../src/shared/components/Modal";
import { Badge } from "../../../../src/shared/components/Badge";
import { Skeleton } from "../../../../src/shared/components/Skeleton";
import { fmtMoney } from "../../../../src/shared/utils/format";

const schema = z.object({ name: z.string().min(1), slug: z.string().regex(/^[a-z0-9-]+$/), description: z.string().optional() });
type Form = z.infer<typeof schema>;

export default function CatalogModerationPage() {
  const cats = useCategories();
  const products = useProducts({ size: 50 });
  const create = useCreateCategory();
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Catalog moderation</h1>
          <p className="text-[var(--color-fg-muted)] mt-1">Manage categories and products.</p>
        </div>
        <Button onClick={() => setOpen(true)}><Plus className="size-4" /> New category</Button>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-3">Categories</h2>
        {cats.isLoading ? <Skeleton className="h-32" /> : (
          <div className="grid md:grid-cols-3 gap-3">
            {cats.data?.map((c) => (
              <Card key={c.id}>
                <CardBody>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-[var(--color-fg-muted)]">{c.slug}</div>
                  {c.description && <p className="text-sm mt-2 text-[var(--color-fg-muted)] line-clamp-2">{c.description}</p>}
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">All products</h2>
        {products.isLoading ? <Skeleton className="h-64" /> : (
          <Card>
            <CardBody className="!p-0">
              <table className="w-full text-sm">
                <thead className="bg-[var(--color-bg-muted)] text-left text-xs text-[var(--color-fg-muted)] uppercase tracking-wider">
                  <tr><th className="p-3">Product</th><th className="p-3">SKU</th><th className="p-3">Status</th><th className="p-3 text-right">Price</th></tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {products.data?.content.map((p) => (
                    <tr key={p.id}>
                      <td className="p-3 font-medium">{p.title}</td>
                      <td className="p-3 font-mono text-xs">{p.sku}</td>
                      <td className="p-3"><Badge tone={p.status === "ACTIVE" ? "success" : "warning"}>{p.status}</Badge></td>
                      <td className="p-3 text-right font-semibold">{fmtMoney(p.retailAmount, p.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardBody>
          </Card>
        )}
      </section>

      <Modal open={open} onOpenChange={setOpen} title="Create category">
        <form onSubmit={handleSubmit((v) => create.mutate(v, { onSuccess: () => { setOpen(false); reset(); }}))} className="space-y-3">
          <Input label="Name" {...register("name")} error={errors.name?.message} />
          <Input label="Slug (lowercase, hyphens)" {...register("slug")} error={errors.slug?.message} />
          <Textarea label="Description" {...register("description")} />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" loading={create.isPending}>Create</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

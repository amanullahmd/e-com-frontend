"use client";
import { useState } from "react";
import { CheckCircle2, EyeOff, ImageOff, Plus, Trash2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useUser } from "../../../../src/modules/identity/hooks/useAuth";
import {
  useCategories, useCategoryAttributes, useCreateProduct,
  useDeleteProduct, useProducts, useUpdateProduct,
} from "../../../../src/modules/catalog/hooks/useCatalog";
import { useIsApprovedSupplier, VerificationBanner } from "../../../../src/modules/supplier/components/VerificationBanner";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Button } from "../../../../src/shared/components/Button";
import { Input, Textarea } from "../../../../src/shared/components/Input";
import { Badge } from "../../../../src/shared/components/Badge";
import { Modal } from "../../../../src/shared/components/Modal";
import { Skeleton } from "../../../../src/shared/components/Skeleton";
import { fmtMoney } from "../../../../src/shared/utils/format";
import { toast } from "sonner";
import { catalogApi } from "../../../../src/modules/catalog/api/catalogApi";

const schema = z.object({
  title: z.string().min(2, "Required"),
  slug: z.string().min(1, "Required").regex(/^[a-z0-9-]+$/, "lowercase letters, numbers, hyphens only"),
  sku: z.string().min(1, "Required"),
  categoryId: z.string().uuid("Pick a category"),
  retailAmount: z.string().min(1, "Required"),
  wholesaleAmount: z.string().optional(),
  currency: z.string().length(3),
  description: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
});
type Form = z.infer<typeof schema>;

export default function SupplierProductsPage() {
  const user = useUser();
  const { approved } = useIsApprovedSupplier();
  const products = useProducts({ supplierCompanyId: user?.id, size: 100 }, { enabled: !!user });
  const create = useCreateProduct();
  const del = useDeleteProduct();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My products</h1>
          <p className="text-[var(--color-fg-muted)] mt-1">{products.data?.totalElements ?? 0} listings</p>
        </div>
        <Button onClick={() => setOpen(true)} disabled={!approved}><Plus className="size-4" /> New product</Button>
      </div>

      <VerificationBanner />

      {products.isLoading ? (
        <div className="grid md:grid-cols-2 gap-3">{Array.from({length:4}).map((_,i)=><Skeleton key={i} className="h-32" />)}</div>
      ) : (products.data?.content.length ?? 0) === 0 ? (
        <Card>
          <CardBody className="text-center py-12 text-[var(--color-fg-muted)]">
            <ImageOff className="size-10 mx-auto mb-3 text-[var(--color-fg-subtle)]" />
            <p className="text-sm">No products yet. {approved ? "Click 'New product' to add your first listing." : "Get verified first to publish products."}</p>
          </CardBody>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-3">
          {products.data!.content.map((p) => (
            <ProductRow key={p.id} product={p} onDelete={() => confirm("Delete this product?") && del.mutate(p.id)} approved={approved} />
          ))}
        </div>
      )}

      {open && approved && <CreateModal onClose={() => setOpen(false)} createMutate={create.mutate} pending={create.isPending} />}
    </div>
  );
}

function ProductRow({ product, onDelete, approved }: { product: any; onDelete: () => void; approved: boolean }) {
  const upd = useUpdateProduct(product.id);
  const img = product.images?.[0]?.url;
  const isActive = product.status === "ACTIVE";
  const togglePublish = () => {
    if (!approved && !isActive) {
      toast.error("Get your account approved first to publish products");
      return;
    }
    upd.mutate({ status: isActive ? "DRAFT" : "ACTIVE" });
  };
  return (
    <Card>
      <CardBody className="flex items-center gap-4">
        <div className="size-16 rounded-md bg-[var(--color-bg-muted)] flex items-center justify-center shrink-0 overflow-hidden">
          {img ? <img src={img} alt={product.title} className="size-full object-cover" /> : <ImageOff className="size-5 text-[var(--color-fg-subtle)]" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-medium truncate">{product.title}</span>
            <Badge tone={isActive ? "success" : "warning"}>{product.status}</Badge>
          </div>
          <div className="text-xs text-[var(--color-fg-muted)]">SKU {product.sku} · {fmtMoney(product.retailAmount, product.currency)}</div>
        </div>
        <Button size="sm" variant="outline" onClick={togglePublish} loading={upd.isPending}>
          {isActive ? <><EyeOff className="size-3.5" /> Unpublish</> : <><CheckCircle2 className="size-3.5" /> Publish</>}
        </Button>
        <button onClick={onDelete} aria-label="Delete product"
                className="p-2 rounded-md text-[var(--color-fg-muted)] hover:text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)]">
          <Trash2 className="size-4" />
        </button>
      </CardBody>
    </Card>
  );
}

function CreateModal({ onClose, createMutate, pending }: {
  onClose: () => void;
  createMutate: (b: any, opts?: any) => void;
  pending: boolean;
}) {
  const cats = useCategories();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { currency: "USD" },
  });
  const categoryId = watch("categoryId");
  const attrs = useCategoryAttributes(categoryId);
  const [attrValues, setAttrValues] = useState<Record<string, string>>({});

  const submit = (v: Form) => {
    createMutate({
      title: v.title,
      slug: v.slug,
      sku: v.sku,
      categoryId: v.categoryId,
      retailAmount: Number(v.retailAmount),
      wholesaleAmount: v.wholesaleAmount ? Number(v.wholesaleAmount) : undefined,
      currency: v.currency,
      description: v.description,
      attributes: attrValues,
      images: v.imageUrl ? [{ url: v.imageUrl }] : [],
    }, { onSuccess: () => onClose() });
  };

  return (
    <Modal open onOpenChange={(o) => !o && onClose()} title="Create product" size="lg">
      <form onSubmit={handleSubmit(submit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Input label="Title" placeholder="Wireless Headphones" {...register("title")} error={errors.title?.message} />
          <Input label="Slug" placeholder="wireless-headphones" {...register("slug")} error={errors.slug?.message} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="SKU" placeholder="HEAD-001" {...register("sku")} error={errors.sku?.message} />
          <div>
            <label className="text-sm font-medium block mb-1.5">Category</label>
            <select
              className="h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-fg)] px-3 text-sm focus:border-[var(--color-primary)] focus:outline-none"
              {...register("categoryId")}
            >
              <option value="">Pick a category…</option>
              {cats.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {errors.categoryId && <p className="text-xs text-[var(--color-danger)] mt-1">{errors.categoryId.message}</p>}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Input label="Retail price" type="number" step="0.01" {...register("retailAmount")} error={errors.retailAmount?.message} />
          <Input label="Wholesale price" type="number" step="0.01" {...register("wholesaleAmount")} hint="Optional B2B price" />
          <Input label="Currency" {...register("currency")} />
        </div>
        <Input label="Image URL (optional)" placeholder="https://…" {...register("imageUrl")} error={errors.imageUrl?.message} />
        <Textarea label="Description" rows={3} {...register("description")} />

        {attrs.data && attrs.data.length > 0 && (
          <div className="border-t border-[var(--color-border)] pt-3">
            <div className="text-sm font-semibold mb-2">Category attributes</div>
            <div className="grid grid-cols-2 gap-3">
              {attrs.data.map((a) => (
                <Input
                  key={a.id}
                  label={`${a.label}${a.required ? " *" : ""}`}
                  value={attrValues[a.name] ?? ""}
                  onChange={(e) => setAttrValues((s) => ({ ...s, [a.name]: e.target.value }))}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex items-start gap-2 rounded-md bg-[var(--color-bg-muted)] p-3 text-xs text-[var(--color-fg-muted)]">
          <CheckCircle2 className="size-4 text-[var(--color-primary)] mt-0.5 shrink-0" />
          <span>Products start as <strong>DRAFT</strong>. Click the Publish toggle on the row to make them visible to shoppers.</span>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={pending}>Create draft</Button>
        </div>
      </form>
    </Modal>
  );
}

// Tree-shaking unused import guard
void catalogApi;

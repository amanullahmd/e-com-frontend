"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useEffect } from "react";
import { CreditCard, MapPin, Lock } from "lucide-react";
import { useCart } from "../../../src/modules/cart/hooks/useCart";
import { useProduct } from "../../../src/modules/catalog/hooks/useCatalog";
import { usePlaceOrder } from "../../../src/modules/order/hooks/useOrders";
import { RouteGuard } from "../../../src/modules/identity/components/RouteGuard";
import { Button } from "../../../src/shared/components/Button";
import { Input, Textarea } from "../../../src/shared/components/Input";
import { Card, CardBody } from "../../../src/shared/components/Card";
import { fmtMoney } from "../../../src/shared/utils/format";

const schema = z.object({
  line1: z.string().min(1, "Required"),
  line2: z.string().optional(),
  city: z.string().min(1, "Required"),
  region: z.string().min(1, "Required"),
  postalCode: z.string().min(1, "Required"),
  country: z.string().length(2, "Use 2-letter country code"),
  notes: z.string().optional(),
});
type Form = z.infer<typeof schema>;

export default function CheckoutPage() {
  return <RouteGuard><CheckoutInner /></RouteGuard>;
}

function CheckoutInner() {
  const router = useRouter();
  const { data: cart } = useCart();
  const place = usePlaceOrder();
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { country: "US" },
  });

  useEffect(() => {
    if (cart && cart.items.length === 0 && !place.isPending && !place.isSuccess) {
      router.push("/cart");
    }
  }, [cart, router, place.isPending, place.isSuccess]);

  const submit = (v: Form) => {
    place.mutate({
      shippingAddress: { line1: v.line1, line2: v.line2, city: v.city, region: v.region, postalCode: v.postalCode, country: v.country },
      notes: v.notes,
    });
  };

  if (!cart) return null;
  const total = cart.subtotal;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <form onSubmit={handleSubmit(submit)} className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-6">
          <Card>
            <CardBody className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2"><MapPin className="size-4 text-[var(--color-primary)]" /> Shipping address</h3>
              <Input label="Address line 1" {...register("line1")} error={errors.line1?.message} />
              <Input label="Address line 2 (optional)" {...register("line2")} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="City" {...register("city")} error={errors.city?.message} />
                <Input label="State / Region" {...register("region")} error={errors.region?.message} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input label="Postal code" {...register("postalCode")} error={errors.postalCode?.message} />
                <Input label="Country (ISO-2)" placeholder="US" {...register("country")} error={errors.country?.message} />
              </div>
              <Textarea label="Delivery notes (optional)" {...register("notes")} />
            </CardBody>
          </Card>
          <Card>
            <CardBody className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2"><CreditCard className="size-4 text-[var(--color-primary)]" /> Payment</h3>
              <div className="rounded-md bg-[var(--color-bg-muted)] p-4 text-sm text-[var(--color-fg-muted)]">
                Demo mode — order will be created with status PENDING. Payment integration coming soon.
              </div>
            </CardBody>
          </Card>
        </div>

        <Card className="h-fit sticky top-20">
          <CardBody className="space-y-3">
            <h3 className="font-semibold mb-2">Order summary</h3>
            {cart.items.map((it) => (
              <SummaryLine key={it.id ?? it.productId} productId={it.productId} quantity={it.quantity}
                           lineAmount={it.lineAmount} currency={cart.currency} />
            ))}
            <div className="border-t border-[var(--color-border)] pt-3 space-y-2">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>{fmtMoney(cart.subtotal, cart.currency)}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-[var(--color-border)]">
                <span>Total</span><span>{fmtMoney(total, cart.currency)}</span>
              </div>
              <p className="text-xs text-[var(--color-fg-muted)] pt-1">Shipping &amp; taxes are calculated by the supplier after the order is placed.</p>
            </div>
            <Button type="submit" size="lg" className="w-full mt-2" loading={place.isPending}>
              <Lock className="size-4" /> Place order
            </Button>
            <p className="text-xs text-[var(--color-fg-muted)] text-center">By placing your order, you agree to our terms.</p>
          </CardBody>
        </Card>
      </form>
    </div>
  );
}

function SummaryLine({ productId, quantity, lineAmount, currency }:
  { productId: string; quantity: number; lineAmount: number; currency: string }) {
  const { data: product } = useProduct(productId);
  return (
    <div className="flex justify-between text-sm">
      <span className="text-[var(--color-fg-muted)] truncate pr-2">
        {product?.title ?? "…"} × {quantity}
      </span>
      <span>{fmtMoney(lineAmount, currency)}</span>
    </div>
  );
}

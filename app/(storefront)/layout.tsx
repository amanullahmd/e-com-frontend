import { TopNav } from "../../src/shared/components/TopNav";
import { Footer } from "../../src/shared/components/Footer";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopNav />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}

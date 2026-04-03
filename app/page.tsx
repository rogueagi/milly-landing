import { MillyLogo } from "@/components/milly-logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { PageWrapper } from "@/components/page-wrapper";

export default function Home() {
  return (
    <div className="min-h-screen bg-milly-carbon flex flex-col items-center justify-center">
      <div className="max-w-md mx-auto px-6 w-full">
        <PageWrapper>
          <div className="flex flex-col items-center gap-8">
            <MillyLogo variant="light" />
            <p className="font-serif italic text-milly-cream/80 text-xl">
              It&apos;s just better.
            </p>
            <NewsletterForm />
            <p className="text-milly-cream/50 text-sm text-center">
              Sign up. We&apos;ll tell you when it&apos;s time to eat.
            </p>
            <footer className="text-milly-cream/30 text-xs">
              &copy; 2026 Milly
            </footer>
          </div>
        </PageWrapper>
      </div>
    </div>
  );
}

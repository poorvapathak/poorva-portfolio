import { ArrowLeftIcon } from "lucide-react";
import { Button3D } from "@/components/ui/button-3d";

export default function NotFound() {
  return (
    <div className="container flex min-h-[70dvh] flex-col items-start justify-center py-20">
      <p className="mb-4 font-mono text-small uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="mb-5 text-h1 font-semibold">This page isn&apos;t in the dataset.</h1>
      <p className="mb-10 max-w-[48ch] text-lg text-muted-foreground">
        The link may be old, or the page may have moved. Everything else is on the home page.
      </p>
      <Button3D href="/">
        <ArrowLeftIcon size={17} aria-hidden /> Back home
      </Button3D>
    </div>
  );
}

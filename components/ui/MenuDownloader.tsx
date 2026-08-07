"use client";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function MenuDownloader() {
  return (
    <Link href="/full-menu" className="w-full sm:w-auto mt-2">
      <Button className="w-full sm:w-auto">
        View / Download Full Menu
      </Button>
    </Link>
  );
}

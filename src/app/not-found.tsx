import Link from "next/link";
import { copy } from "@/config/copy";

export default function NotFound() {
  return (
    <main className="panel">
      <p>{copy.missing}</p>
      <Link href="/" className="btn btn-ghost">
        {copy.back}
      </Link>
    </main>
  );
}

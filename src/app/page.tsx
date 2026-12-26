import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
     <h1>Welcome to home page</h1>

<div>
  <Link href="/dashboard" className="underline">Go to Dashboard</Link>
</div>
    </div>
  );
}

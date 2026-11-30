import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin",
};

export default function AdminPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center gap-4 px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-[#067ba6]">
        Admin panel
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-[#16103f]">
        Coming soon
      </h1>
      <p className="max-w-xl text-base leading-7 text-[#5e6470]">
        This route is reserved for the Central Public School admin dashboard.
        Authentication, content management, and notices APIs will be added in a
        later phase.
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex w-fit rounded-full bg-[#067ba6] px-5 py-3 text-sm font-medium text-white"
      >
        Back to website
      </Link>
    </main>
  );
}

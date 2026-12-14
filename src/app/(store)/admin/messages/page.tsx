import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const user = await getSession();
  if (!user || user.role !== "ADMIN") redirect("/account");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 100 });

  return (
    <div className="container-shell py-10 md:py-14">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-3">Admin</p>
          <h1 className="section-title">Contact messages</h1>
          <p className="text-muted mt-2">Messages submitted from the contact form.</p>
        </div>
        <Link href="/admin" className="btn btn-secondary">Back to dashboard</Link>
      </div>
      <div className="surface p-6 overflow-x-auto">
        {messages.length === 0 ? <p className="text-muted text-sm">No messages yet.</p> : (
          <table className="w-full text-sm">
            <thead><tr className="text-left text-muted border-b border-line">
              <th className="py-2 pr-3 font-medium">Date</th><th className="py-2 pr-3 font-medium">From</th><th className="py-2 pr-3 font-medium">Subject</th><th className="py-2 font-medium">Message</th>
            </tr></thead>
            <tbody>
              {messages.map((m) => (
                <tr key={m.id} className="border-b border-line last:border-0 align-top">
                  <td className="py-3 pr-3 text-muted whitespace-nowrap">{new Date(m.createdAt).toLocaleString()}</td>
                  <td className="py-3 pr-3">{m.name}<div className="text-xs text-muted">{m.email}</div></td>
                  <td className="py-3 pr-3 font-medium">{m.subject}</td>
                  <td className="py-3 text-muted max-w-xl">{m.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
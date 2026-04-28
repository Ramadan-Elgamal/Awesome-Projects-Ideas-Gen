import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { User, Mail, Calendar } from "lucide-react";

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const user = session?.user;

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??";

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "—";

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-[32px] font-bold text-notion-black dark:text-white/90 tracking-[-1px] mb-1">
          Profile
        </h1>
        <p className="text-[15px] text-notion-gray-500 dark:text-white/50">
          Your account details.
        </p>
      </div>

      {/* Avatar card */}
      <div className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-8 shadow-[var(--shadow-notion-card)] mb-5">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 rounded-full bg-notion-blue text-white flex items-center justify-center text-[22px] font-bold shrink-0">
            {initials}
          </div>
          <div>
            <p className="text-[22px] font-bold text-notion-black dark:text-white/90 tracking-[-0.25px]">
              {user?.name || "Developer"}
            </p>
            <p className="text-[14px] text-notion-gray-500 dark:text-white/50 mt-0.5">
              Free plan
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 py-3 border-b border-black/10 dark:border-white/10">
            <User className="w-4 h-4 text-notion-gray-300 dark:text-white/30 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-notion-gray-300 dark:text-white/30 uppercase tracking-[0.1px] mb-0.5">
                Name
              </p>
              <p className="text-[15px] text-notion-black dark:text-white/90 font-medium">
                {user?.name || "—"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 py-3 border-b border-black/10 dark:border-white/10">
            <Mail className="w-4 h-4 text-notion-gray-300 dark:text-white/30 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-notion-gray-300 dark:text-white/30 uppercase tracking-[0.1px] mb-0.5">
                Email Address
              </p>
              <p className="text-[15px] text-notion-black dark:text-white/90 font-medium">
                {user?.email || "—"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 py-3">
            <Calendar className="w-4 h-4 text-notion-gray-300 dark:text-white/30 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-notion-gray-300 dark:text-white/30 uppercase tracking-[0.1px] mb-0.5">
                Member Since
              </p>
              <p className="text-[15px] text-notion-black dark:text-white/90 font-medium">
                {memberSince}
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-[13px] text-notion-gray-300 dark:text-white/30 text-center">
        To edit your profile details, go to{" "}
        <a href="/dashboard/settings" className="text-notion-blue hover:underline">
          Settings
        </a>
        .
      </p>
    </div>
  );
}

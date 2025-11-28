import { redirect } from "next/navigation";

export const metadata = {
  title: "Redirecting to Dashboard",
  description: "Redirecting root to /dashboard",
};

export default function Home() {
  redirect("/dashboard");
}

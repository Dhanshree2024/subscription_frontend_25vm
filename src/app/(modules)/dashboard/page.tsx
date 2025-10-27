import Dashboard from "./component/Dashboard";

export default async function DashboardPage() {
  // Example: fetch from API or session
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
    cache: "no-store",
    credentials: "include",
  });
  const { user, subscription, subscriptionExpired } = await res.json();

  return (
    <Dashboard
      user={user}
      subscription={subscription}
      subscriptionExpired={subscriptionExpired}
    />
  );
}

import { DashboardLayout } from "@/presentation/layouts/DashboardLayout";

export function App(): React.ReactElement {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Welcome back!</h2>
          <p className="text-muted-foreground">
            Here's what's happening with your business today.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-sm font-medium text-muted-foreground">Total Revenue</h3>
            <p className="mt-2 text-3xl font-bold">$45,231.89</p>
            <p className="mt-1 text-xs text-muted-foreground">+20.1% from last month</p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-sm font-medium text-muted-foreground">Active Users</h3>
            <p className="mt-2 text-3xl font-bold">2,350</p>
            <p className="mt-1 text-xs text-muted-foreground">+15% from last month</p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h3 className="text-sm font-medium text-muted-foreground">Organizations</h3>
            <p className="mt-2 text-3xl font-bold">127</p>
            <p className="mt-1 text-xs text-muted-foreground">+8 new this month</p>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">New organization created</p>
                <p className="text-xs text-muted-foreground">
                  Acme Corp joined 2 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">Report generated</p>
                <p className="text-xs text-muted-foreground">
                  Q4 Financial Report - 5 hours ago
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">User milestone reached</p>
                <p className="text-xs text-muted-foreground">
                  2,000 active users - Yesterday
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

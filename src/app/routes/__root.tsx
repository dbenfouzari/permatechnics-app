import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { DashboardLayout } from "@/presentation/layouts/DashboardLayout";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent(): React.ReactElement {
  return (
    <DashboardLayout>
      <Outlet />
      <TanStackRouterDevtools />
    </DashboardLayout>
  );
}

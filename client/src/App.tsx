import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Shell from "@/components/layout/Shell";
import Dashboard from "@/pages/dashboard";
import RoomBoard from "@/pages/room-board";
import Properties from "@/pages/properties";
import Rooms from "@/pages/rooms";
import LiveStatus from "@/pages/live-status";
import Tasks from "@/pages/tasks";
import Inspections from "@/pages/inspections";
import Issues from "@/pages/issues";
import Shifts from "@/pages/shifts";
import Inventory from "@/pages/inventory";
import ImportExport from "@/pages/import-export";

function Router() {
  return (
    <Shell>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/room-board" component={RoomBoard} />
        <Route path="/properties" component={Properties} />
        <Route path="/rooms" component={Rooms} />
        <Route path="/live-status" component={LiveStatus} />
        <Route path="/tasks" component={Tasks} />
        <Route path="/inspections" component={Inspections} />
        <Route path="/issues" component={Issues} />
        <Route path="/shifts" component={Shifts} />
        <Route path="/inventory" component={Inventory} />
        <Route path="/import-export" component={ImportExport} />
        <Route component={NotFound} />
      </Switch>
    </Shell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
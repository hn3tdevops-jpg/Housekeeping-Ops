import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertTriangle, Users, BedDouble, Droplets } from "lucide-react";
import { MOCK_LIVE_STATUS, MOCK_TASKS, MOCK_ISSUES } from "@/lib/mock-data";

export default function Dashboard() {
  const cleanRooms = MOCK_LIVE_STATUS.filter(r => r.hkStatus === "Clean").length;
  const dirtyRooms = MOCK_LIVE_STATUS.filter(r => r.hkStatus === "Dirty" || r.hkStatus === "Cleaning").length;
  
  const pendingTasks = MOCK_TASKS.filter(t => t.status !== "Completed").length;
  const openIssues = MOCK_ISSUES.filter(i => i.status !== "Resolved").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Operations Dashboard</h1>
        <p className="text-muted-foreground mt-2">Overview of housekeeping activities at Seaview Motel.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Clean Rooms</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{cleanRooms}</div>
            <p className="text-xs text-muted-foreground mt-1">Ready for check-in</p>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Dirty / Cleaning</CardTitle>
            <Droplets className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dirtyRooms}</div>
            <p className="text-xs text-muted-foreground mt-1">Require service</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all staff</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openIssues}</div>
            <p className="text-xs text-muted-foreground mt-1">Maintenance required</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Priority Rooms</CardTitle>
                <CardDescription>Rooms needing immediate attention</CardDescription>
              </div>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20">
                Action Needed
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_LIVE_STATUS.filter(r => r.priority === "High" || r.hkStatus === "Out of Order").map(room => (
                <div key={room.id} className="flex items-center justify-between border-b border-border/50 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md bg-secondary flex items-center justify-center font-bold">
                      {room.roomNumber}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{room.hkStatus}</p>
                      <p className="text-xs text-muted-foreground">FO: {room.foStatus}</p>
                    </div>
                  </div>
                  <Badge variant={room.priority === "High" ? "destructive" : "secondary"}>
                    {room.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Tasks</CardTitle>
                <CardDescription>Latest updates from staff</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_TASKS.slice(0, 4).map(task => (
                <div key={task.id} className="flex flex-col gap-1 border-b border-border/50 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Room {task.roomId.split('-')[1]} - {task.taskType}</span>
                    <Badge variant="outline" className={
                      task.status === "Completed" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      task.status === "In Progress" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      "bg-secondary text-secondary-foreground"
                    }>
                      {task.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>{task.assignedTo}</span>
                    <span className="text-border mx-1">•</span>
                    <Clock className="h-3 w-3" />
                    <span>{task.estMinutes} min</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
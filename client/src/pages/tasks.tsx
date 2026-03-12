import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MOCK_TASKS } from "@/lib/mock-data";

export default function Tasks() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Housekeeping Tasks</h1>
        <p className="text-muted-foreground mt-2">Manage daily assignments and track progress.</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Task ID</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Est. Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_TASKS.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="pl-6 font-medium text-muted-foreground">{task.id}</TableCell>
                  <TableCell className="font-semibold">{task.roomId.split('-')[1]}</TableCell>
                  <TableCell>{task.taskType}</TableCell>
                  <TableCell>{task.assignedTo}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      task.status === "Completed" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      task.status === "In Progress" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                      "bg-secondary text-secondary-foreground"
                    }>
                      {task.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{task.estMinutes} mins</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
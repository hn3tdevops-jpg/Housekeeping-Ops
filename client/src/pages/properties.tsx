import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MOCK_PROPERTIES } from "@/lib/mock-data";

export default function Properties() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Properties</h1>
        <p className="text-muted-foreground mt-2">Manage portfolio and syncing status.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Connected Properties</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Rooms</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Sync</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_PROPERTIES.map((prop) => (
                <TableRow key={prop.id}>
                  <TableCell className="font-medium text-muted-foreground">{prop.id}</TableCell>
                  <TableCell className="font-semibold">{prop.name}</TableCell>
                  <TableCell>{prop.rooms}</TableCell>
                  <TableCell>
                    <Badge variant={prop.status === "Active" ? "default" : "secondary"} className={
                      prop.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20" : ""
                    }>
                      {prop.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{new Date(prop.lastSync).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
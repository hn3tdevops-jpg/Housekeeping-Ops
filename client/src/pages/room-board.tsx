import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, AlertCircle, Clock, PlayCircle, CheckCircle2, User, Wrench } from "lucide-react";
import { MOCK_ROOM_BOARD } from "@/lib/mock-data";

export default function RoomBoard() {
  const [search, setSearch] = useState("");
  const [selectedRoom, setSelectedRoom] = useState<typeof MOCK_ROOM_BOARD[0] | null>(null);

  const filteredRooms = MOCK_ROOM_BOARD.filter(room => 
    room.room_number.includes(search) || 
    room.assigned_staff_name?.toLowerCase().includes(search.toLowerCase())
  );

  const kpis = {
    total: MOCK_ROOM_BOARD.length,
    dirty: MOCK_ROOM_BOARD.filter(r => r.room_operational_status.includes("DIRTY")).length,
    cleaning: MOCK_ROOM_BOARD.filter(r => r.room_operational_status === "CLEANING").length,
    clean: MOCK_ROOM_BOARD.filter(r => r.room_operational_status.includes("CLEAN") && r.room_operational_status !== "CLEANING").length,
    issues: MOCK_ROOM_BOARD.filter(r => r.issue_count > 0).length,
  };

  const getStatusColor = (status: string) => {
    if (status.includes("CLEAN") && status !== "CLEANING") return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    if (status.includes("DIRTY")) return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    if (status === "CLEANING") return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    if (status === "OUT_OF_ORDER") return "bg-destructive/10 text-destructive border-destructive/20";
    return "bg-secondary text-secondary-foreground";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Room Board</h1>
          <p className="text-muted-foreground mt-2">Live operational view of all property rooms.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="BLDG1_F1">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Sector" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Sectors</SelectItem>
              <SelectItem value="BLDG1_F1">Building 1 - Floor 1</SelectItem>
              <SelectItem value="BLDG1_F2">Building 1 - Floor 2</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            Bulk Actions
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="bg-card">
          <CardContent className="p-4 flex flex-col justify-center">
            <p className="text-sm font-medium text-muted-foreground">Total Rooms</p>
            <p className="text-2xl font-bold">{kpis.total}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-500/20 bg-amber-500/5">
          <CardContent className="p-4 flex flex-col justify-center">
            <p className="text-sm font-medium text-amber-600 dark:text-amber-500">Dirty</p>
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-400">{kpis.dirty}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-500/20 bg-blue-500/5">
          <CardContent className="p-4 flex flex-col justify-center">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-500">Cleaning</p>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">{kpis.cleaning}</p>
          </CardContent>
        </Card>
        <Card className="border-emerald-500/20 bg-emerald-500/5">
          <CardContent className="p-4 flex flex-col justify-center">
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-500">Clean</p>
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">{kpis.clean}</p>
          </CardContent>
        </Card>
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="p-4 flex flex-col justify-center">
            <p className="text-sm font-medium text-destructive">Issues</p>
            <p className="text-2xl font-bold text-destructive">{kpis.issues}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Table */}
      <Card>
        <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by room or staff..." 
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="secondary" className="w-full sm:w-auto gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Room</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Est. Time</TableHead>
              <TableHead>Issues</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRooms.map((room) => (
              <TableRow key={room.room_id}>
                <TableCell className="font-bold text-lg">{room.room_number}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusColor(room.room_operational_status)}>
                    {room.room_operational_status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell>
                  {room.priority === 'HIGH' || room.priority === 'URGENT' ? (
                    <Badge variant="destructive" className="flex w-fit items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {room.priority}
                    </Badge>
                  ) : (
                    <span className="text-sm text-muted-foreground">{room.priority}</span>
                  )}
                </TableCell>
                <TableCell>
                  {room.assigned_staff_name ? (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                        {room.assigned_staff_name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium">{room.assigned_staff_name}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground italic">Unassigned</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {room.estimated_clean_minutes}m
                  </div>
                </TableCell>
                <TableCell>
                  {room.issue_count > 0 ? (
                    <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
                      <Wrench className="h-3 w-3" />
                      {room.issue_count}
                    </Badge>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedRoom(room)}>
                        View Details
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
                      <SheetHeader className="mb-6">
                        <SheetTitle className="text-2xl flex items-center gap-3">
                          Room {selectedRoom?.room_number}
                          <Badge variant="outline" className={getStatusColor(selectedRoom?.room_operational_status || "")}>
                            {selectedRoom?.room_operational_status.replace('_', ' ')}
                          </Badge>
                        </SheetTitle>
                        <SheetDescription>
                          ID: {selectedRoom?.room_id} • Sector: {selectedRoom?.sector_code}
                        </SheetDescription>
                      </SheetHeader>
                      
                      {selectedRoom && (
                        <div className="space-y-6">
                          {/* Quick Actions */}
                          <div className="grid grid-cols-2 gap-3">
                            <Button className="w-full gap-2" variant={selectedRoom.room_operational_status === "CLEANING" ? "secondary" : "default"}>
                              {selectedRoom.room_operational_status === "CLEANING" ? (
                                <><CheckCircle2 className="h-4 w-4" /> Mark Complete</>
                              ) : (
                                <><PlayCircle className="h-4 w-4" /> Start Cleaning</>
                              )}
                            </Button>
                            <Button variant="outline" className="w-full gap-2">
                              <Wrench className="h-4 w-4" /> Report Issue
                            </Button>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-semibold border-b border-border pb-2">Assignment Details</h4>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                  <User className="h-5 w-5" />
                                </div>
                                <div>
                                  <p className="font-medium">{selectedRoom.assigned_staff_name || "Unassigned"}</p>
                                  <p className="text-xs text-muted-foreground">Housekeeper</p>
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">Reassign</Button>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 bg-muted/50 p-4 rounded-lg">
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Est. Time</p>
                                <p className="font-medium">{selectedRoom.estimated_clean_minutes} mins</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Priority</p>
                                <p className="font-medium">{selectedRoom.priority}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Started At</p>
                                <p className="font-medium">{selectedRoom.started_at || "Not started"}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Completed At</p>
                                <p className="font-medium">{selectedRoom.completed_at || "-"}</p>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-semibold border-b border-border pb-2">Known Issues ({selectedRoom.issue_count})</h4>
                            {selectedRoom.issue_count > 0 ? (
                              <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-3">
                                <p className="text-sm font-medium text-destructive flex items-center gap-2">
                                  <AlertCircle className="h-4 w-4" />
                                  Active maintenance requested
                                </p>
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground">No active issues for this room.</p>
                            )}
                          </div>
                        </div>
                      )}
                    </SheetContent>
                  </Sheet>
                </TableCell>
              </TableRow>
            ))}
            
            {filteredRooms.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                  No rooms found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
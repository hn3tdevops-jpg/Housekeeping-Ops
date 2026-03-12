import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_LIVE_STATUS } from "@/lib/mock-data";

export default function LiveStatus() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Live Room Status</h1>
        <p className="text-muted-foreground mt-2">Real-time housekeeping and front office status.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MOCK_LIVE_STATUS.map((room) => (
          <Card key={room.id} className="overflow-hidden hover-elevate cursor-pointer transition-all">
            <div className={`h-2 w-full ${
              room.hkStatus === 'Clean' ? 'bg-emerald-500' :
              room.hkStatus === 'Dirty' ? 'bg-amber-500' :
              room.hkStatus === 'Cleaning' ? 'bg-blue-500' :
              'bg-destructive'
            }`} />
            <CardContent className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div className="text-3xl font-bold tracking-tighter">{room.roomNumber}</div>
                {room.priority === 'High' && (
                  <Badge variant="destructive" className="animate-pulse">PRIORITY</Badge>
                )}
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">HK Status</p>
                  <p className="text-sm font-medium">{room.hkStatus}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold mb-1">FO Status</p>
                  <p className="text-sm font-medium">{room.foStatus}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
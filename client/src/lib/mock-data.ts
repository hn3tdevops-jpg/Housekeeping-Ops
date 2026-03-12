// Mock data aligning with the HKops spreadsheet contract

export const MOCK_PROPERTIES = [
  { id: "P-001", name: "Seaview Motel", rooms: 45, status: "Active", lastSync: "2024-05-12T08:30:00Z" },
  { id: "P-002", name: "Downtown Suites", rooms: 120, status: "Active", lastSync: "2024-05-12T09:15:00Z" },
  { id: "P-003", name: "Airport Express Inn", rooms: 80, status: "Maintenance", lastSync: "2024-05-11T14:20:00Z" }
];

export const MOCK_ROOMS = [
  { id: "R-101", propertyId: "P-001", number: "101", type: "Single Queen", floor: 1, status: "Clean", condition: "Good" },
  { id: "R-102", propertyId: "P-001", number: "102", type: "Double Queen", floor: 1, status: "Dirty", condition: "Good" },
  { id: "R-103", propertyId: "P-001", number: "103", type: "King Suite", floor: 1, status: "Cleaning", condition: "Minor Issue" },
  { id: "R-104", propertyId: "P-001", number: "104", type: "Single Queen", floor: 1, status: "Out of Order", condition: "Major Issue" },
  { id: "R-201", propertyId: "P-002", number: "201", type: "King Standard", floor: 2, status: "Clean", condition: "Good" },
  { id: "R-202", propertyId: "P-002", number: "202", type: "King Standard", floor: 2, status: "Inspected", condition: "Excellent" },
];

export const MOCK_LIVE_STATUS = [
  { id: "LS-1", roomId: "R-101", roomNumber: "101", hkStatus: "Clean", foStatus: "Occupied", reservationId: "RES-8921", priority: "Normal" },
  { id: "LS-2", roomId: "R-102", roomNumber: "102", hkStatus: "Dirty", foStatus: "Checkout", reservationId: "RES-8910", priority: "High" },
  { id: "LS-3", roomId: "R-103", roomNumber: "103", hkStatus: "Cleaning", foStatus: "Stayover", reservationId: "RES-8933", priority: "Normal" },
  { id: "LS-4", roomId: "R-104", roomNumber: "104", hkStatus: "Out of Order", foStatus: "Vacant", reservationId: null, priority: "Low" },
];

export const MOCK_TASKS = [
  { id: "T-001", roomId: "R-102", taskType: "Checkout Clean", assignedTo: "Maria G.", status: "Pending", estMinutes: 45, priority: "High" },
  { id: "T-002", roomId: "R-103", taskType: "Stayover Service", assignedTo: "Sarah L.", status: "In Progress", estMinutes: 20, priority: "Normal" },
  { id: "T-003", roomId: "R-201", taskType: "Deep Clean", assignedTo: "John D.", status: "Completed", estMinutes: 90, priority: "Low" },
];

export const MOCK_ISSUES = [
  { id: "I-001", roomId: "R-104", category: "Plumbing", description: "Leaking faucet in bathroom", status: "Open", reportedBy: "Maria G.", date: "2024-05-12" },
  { id: "I-002", roomId: "R-103", category: "Electrical", description: "Bedside lamp not working", status: "In Progress", reportedBy: "Sarah L.", date: "2024-05-11" },
];

export const MOCK_SHIFTS = [
  { id: "S-001", staffName: "Maria G.", role: "Housekeeper", property: "Seaview Motel", date: "2024-05-12", start: "08:00", end: "16:00", status: "Active" },
  { id: "S-002", staffName: "Sarah L.", role: "Housekeeper", property: "Seaview Motel", date: "2024-05-12", start: "09:00", end: "17:00", status: "Active" },
  { id: "S-003", staffName: "Elena R.", role: "Supervisor", property: "Seaview Motel", date: "2024-05-12", start: "07:30", end: "15:30", status: "Active" },
];

export const MOCK_INVENTORY = [
  { id: "INV-001", item: "Bath Towel", category: "Linens", currentStock: 150, parLevel: 200, status: "Low" },
  { id: "INV-002", item: "Hand Towel", category: "Linens", currentStock: 320, parLevel: 300, status: "Good" },
  { id: "INV-003", item: "Shampoo (Small)", category: "Amenities", currentStock: 80, parLevel: 500, status: "Critical" },
  { id: "INV-004", item: "Soap Bar", category: "Amenities", currentStock: 450, parLevel: 400, status: "Good" },
];

export const MOCK_ROOM_BOARD = [
  {
    room_id: "ROOM_A_101",
    room_number: "101",
    sector_code: "BLDG1_F1",
    room_operational_status: "VACANT_DIRTY",
    priority: "NORMAL",
    assigned_staff_name: "Maria",
    estimated_clean_minutes: 25,
    started_at: null,
    completed_at: null,
    issue_count: 0
  },
  {
    room_id: "ROOM_A_102",
    room_number: "102",
    sector_code: "BLDG1_F1",
    room_operational_status: "VACANT_CLEAN",
    priority: "NORMAL",
    assigned_staff_name: null,
    estimated_clean_minutes: 15,
    started_at: "09:00",
    completed_at: "09:20",
    issue_count: 0
  },
  {
    room_id: "ROOM_A_103",
    room_number: "103",
    sector_code: "BLDG1_F1",
    room_operational_status: "OCCUPIED_DIRTY",
    priority: "HIGH",
    assigned_staff_name: "Sarah",
    estimated_clean_minutes: 30,
    started_at: null,
    completed_at: null,
    issue_count: 1
  },
  {
    room_id: "ROOM_A_104",
    room_number: "104",
    sector_code: "BLDG1_F1",
    room_operational_status: "CLEANING",
    priority: "NORMAL",
    assigned_staff_name: "Maria",
    estimated_clean_minutes: 40,
    started_at: "10:15",
    completed_at: null,
    issue_count: 0
  },
  {
    room_id: "ROOM_A_105",
    room_number: "105",
    sector_code: "BLDG1_F1",
    room_operational_status: "OUT_OF_ORDER",
    priority: "URGENT",
    assigned_staff_name: null,
    estimated_clean_minutes: 0,
    started_at: null,
    completed_at: null,
    issue_count: 2
  }
];
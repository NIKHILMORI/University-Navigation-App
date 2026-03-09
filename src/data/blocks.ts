export interface AppLocation {
    id: string;
    name: string;
    lat: number;
    lng: number;
    type: 'department' | 'hostel' | 'amenity';
}

// Approximate coordinate grid based on a real map of VGEC Chandkheda, Ahmedabad
// Using bounds roughly around: 23.1054° N, 72.5939° E
// Exact coordinates matched against Google Maps / OpenStreetMap for VGEC Chandkheda
export const campusLocations: AppLocation[] = [
    { id: 'A', name: 'Principal\'s Office & Administration (Block A)', lat: 23.1065713, lng: 72.5955857, type: 'department' },
    { id: 'B', name: 'Information Technology (Block B)', lat: 23.1062899, lng: 72.5952262, type: 'department' },
    { id: 'C', name: 'Electrical Engineering (Block C)', lat: 23.1066246, lng: 72.5949211, type: 'department' },
    { id: 'D', name: 'Computer Engineering (Block D)', lat: 23.1063500, lng: 72.5945660, type: 'department' },
    { id: 'E', name: 'Gymkhana / Canteen (Block E)', lat: 23.1066590, lng: 72.5942506, type: 'amenity' },
    { id: 'F', name: 'Electronics & Comm. (Block F)', lat: 23.1069525, lng: 72.5946188, type: 'department' },
    { id: 'G', name: 'Chemical Engineering / Block G', lat: 23.1072770, lng: 72.5943137, type: 'department' },
    { id: 'H', name: 'Instrumentation & Chemical (Block H)', lat: 23.1075523, lng: 72.5946694, type: 'department' },
    { id: 'I', name: 'Central Block (Block I)', lat: 23.1072385, lng: 72.5949937, type: 'department' },
    { id: 'J', name: 'Mechanical & Chemical (Block J)', lat: 23.1075098, lng: 72.5953069, type: 'department' },
    { id: 'K', name: 'IC Engineering (Block K)', lat: 23.1071772, lng: 72.5956362, type: 'department' },
    { id: 'L', name: 'Electrical Labs (Block L)', lat: 23.1069059, lng: 72.5952665, type: 'department' },
    { id: 'M', name: 'Mechanical Engineering Labs (Block M)', lat: 23.1081619, lng: 72.5947090, type: 'department' },
    { id: 'N', name: 'Civil Engineering (Block N)', lat: 23.1080303, lng: 72.5940999, type: 'department' },
    { id: 'W', name: 'Workshop & Library (Block W)', lat: 23.1080761, lng: 72.5952606, type: 'amenity' },
    { id: 'BH-1', name: 'Boys Hostel 1', lat: 23.1073436, lng: 72.5932729, type: 'hostel' },
    { id: 'BH-2', name: 'Boys Hostel 2', lat: 23.1078960, lng: 72.5934433, type: 'hostel' },
    { id: 'GH', name: 'Girls Hostel', lat: 23.1076630, lng: 72.5963371, type: 'hostel' },
    { id: 'GTU', name: 'Gujarat Technological University', lat: 23.1058823, lng: 72.5937267, type: 'amenity' },
    { id: 'GATE', name: 'Main Gate (Visat Road)', lat: 23.1042500, lng: 72.5940000, type: 'amenity' }
];

// Exact Map Center for VGEC
export const campusCenter = {
    lat: 23.1070500,
    lng: 72.5948500
};

import { Location, TransportRule, Building, Bus, BusStatus } from './types';

// The "Knowledge Base" simulating Firebase Firestore
export const locations: Location[] = [
  // == Residential Colleges (Kolej) ==
  { id: 'k10', name: 'Kolej Sepuluh (K10)', type: 'college', zone: 'Residential North', coordinates: { latitude: 2.9982, longitude: 101.7131 }, tags: ['residential'] },
  { id: 'k11', name: 'Kolej Sebelas (K11)', type: 'college', zone: 'Residential North', coordinates: { latitude: 2.9975, longitude: 101.7122 }, tags: ['residential'] },
  { id: 'k12', name: 'Kolej Dua Belas (K12)', type: 'college', zone: 'Residential North', coordinates: { latitude: 2.9967, longitude: 101.7139 }, tags: ['residential'] },
  { id: 'k13', name: 'Kolej Tiga Belas (K13)', type: 'college', zone: 'Residential North', coordinates: { latitude: 2.9971, longitude: 101.7155 }, tags: ['residential'] },
  { id: 'k14', name: 'Kolej Empat Belas (K14)', type: 'college', zone: 'Residential North', coordinates: { latitude: 2.9956, longitude: 101.7145 }, tags: ['residential'] },
  { id: 'k15', name: 'Kolej Lima Belas (K15)', type: 'college', zone: 'Residential North', coordinates: { latitude: 2.9949, longitude: 101.7132 }, tags: ['residential'] },
  { id: 'k16', name: 'Kolej Enam Belas (K16)', type: 'college', zone: 'Residential North', coordinates: { latitude: 2.9942, longitude: 101.7148 }, tags: ['residential'] },
  { id: 'k17', name: 'Kolej Tujuh Belas (K17)', type: 'college', zone: 'Residential North', coordinates: { latitude: 3.0011, longitude: 101.7118 }, tags: ['residential', 'new'] },
  { id: 'ktp', name: 'Kolej Tun Perak (KTP)', type: 'college', zone: 'Residential South', coordinates: { latitude: 2.9930, longitude: 101.7251 }, tags: ['residential'] },
  { id: 'kpz', name: 'Kolej Pendeta Za\'ba (KPZ)', type: 'college', zone: 'Residential South', coordinates: { latitude: 2.9922, longitude: 101.7245 }, tags: ['residential'] },
  { id: 'kosass', name: 'Kolej Sultan Alaeddin Suleiman Shah (KOSASS)', type: 'college', zone: 'Residential South', coordinates: { latitude: 2.9959, longitude: 101.7299 }, tags: ['residential', 'sports-focus'] },
  { id: 'kc', name: 'Kolej Canselor', type: 'college', zone: 'Residential South', coordinates: { latitude: 2.9945, longitude: 101.7285 }, tags: ['residential'] },

  // == Faculties (Fakulti) ==
  { id: 'fsktm', name: 'Fakulti Sains Komputer dan Teknologi Maklumat', type: 'faculty', zone: 'Academic North', coordinates: { latitude: 3.0050, longitude: 101.7230 }, tags: ['academic', 'computers', 'it'] },
  { id: 'feng', name: 'Fakulti Kejuruteraan', type: 'faculty', zone: 'Academic North', coordinates: { latitude: 3.0065, longitude: 101.7225 }, tags: ['academic', 'engineering'] },
  { id: 'fbmk', name: 'Fakulti Bahasa Moden dan Komunikasi', type: 'faculty', zone: 'Academic South', coordinates: { latitude: 3.0021, longitude: 101.7248 }, tags: ['academic', 'languages'] },
  { id: 'fem', name: 'Fakulti Ekonomi dan Pengurusan', type: 'faculty', zone: 'Academic South', coordinates: { latitude: 3.0015, longitude: 101.7255 }, tags: ['academic', 'business'] },
  { id: 'fpp', name: 'Fakulti Pengajian Pendidikan', type: 'faculty', zone: 'Academic South', coordinates: { latitude: 3.0028, longitude: 101.7262 }, tags: ['academic', 'education'] },
  { id: 'fstm', name: 'Fakulti Sains dan Teknologi Makanan', type: 'faculty', zone: 'Academic North', coordinates: { latitude: 3.0045, longitude: 101.7280 }, tags: ['academic', 'food-science'] },
  { id: 'fec', name: 'Fakulti Ekologi Manusia', type: 'faculty', zone: 'Academic South', coordinates: { latitude: 3.0008, longitude: 101.7265 }, tags: ['academic', 'ecology'] },
  { id: 'fpertanian', name: 'Fakulti Pertanian', type: 'faculty', zone: 'Academic Core', coordinates: { latitude: 3.0033, longitude: 101.7245 }, tags: ['academic', 'agriculture'] },
  { id: 'fperhutanan', name: 'Fakulti Perhutanan dan Alam Sekitar', type: 'faculty', zone: 'Academic Core', coordinates: { latitude: 3.0058, longitude: 101.7255 }, tags: ['academic', 'forestry'] },
  { id: 'fvet', name: 'Fakulti Perubatan Veterinar', type: 'faculty', zone: 'Medical Complex', coordinates: { latitude: 2.9915, longitude: 101.7095 }, tags: ['academic', 'veterinary'] },
  { id: 'fpsk', name: 'Fakulti Perubatan dan Sains Kesihatan', type: 'faculty', zone: 'Medical Complex', coordinates: { latitude: 2.9900, longitude: 101.7088 }, tags: ['academic', 'medical'] },
  { id: 'fs', name: 'Fakulti Sains', type: 'faculty', zone: 'Academic North', coordinates: { latitude: 3.0072, longitude: 101.7248 }, tags: ['academic', 'science'] },
  { id: 'frsb', name: 'Fakulti Reka Bentuk dan Seni Bina', type: 'faculty', zone: 'Academic South', coordinates: { latitude: 3.0001, longitude: 101.7259 }, tags: ['academic', 'design', 'architecture'] },

  // == Central Buildings & Facilities ==
  { id: 'psas_library', name: 'Perpustakaan Sultan Abdul Samad (PSAS)', type: 'library', zone: 'Central Admin', coordinates: { latitude: 3.0030, longitude: 101.7220 }, rating: 4.8, tags: ['quiet', 'air-con', 'study-spot', 'books'] },
  { id: 'canselori', name: 'Bangunan Canselori Putra', type: 'faculty', zone: 'Central Admin', coordinates: { latitude: 3.0041, longitude: 101.7201 }, tags: ['admin', 'official'] },
  { id: 'pku', name: 'Pusat Kesihatan Universiti (PKU)', type: 'faculty', zone: 'Facilities', coordinates: { latitude: 2.9988, longitude: 101.7221 }, tags: ['health', 'clinic'] },
  { id: 'masjid', name: 'Masjid UPM', type: 'faculty', zone: 'Facilities', coordinates: { latitude: 2.9995, longitude: 101.7205 }, tags: ['religious', 'prayer'] },
  { id: 'sport_complex', name: 'Kompleks Sukan', type: 'faculty', zone: 'Facilities', coordinates: { latitude: 2.9977, longitude: 101.7291 }, tags: ['sports', 'recreation', 'gym'] },
  { id: 'dewan_besar', name: 'Dewan Besar PKKSSAAS', type: 'faculty', zone: 'Central Admin', coordinates: { latitude: 3.0035, longitude: 101.7212 }, tags: ['event', 'hall', 'convocation'] },
  { id: 'bukit_ekspo', name: 'Bukit Ekspo', type: 'faculty', zone: 'Facilities', coordinates: { latitude: 2.9933, longitude: 101.7125 }, tags: ['recreation', 'events', 'park'] },
  { id: 'tpu', name: 'Taman Pertanian Universiti (TPU)', type: 'faculty', zone: 'Facilities', coordinates: { latitude: 2.9850, longitude: 101.7150 }, tags: ['agriculture', 'farm', 'recreation'] },
  { id: 'pusat_islam', name: 'Pusat Islam UPM', type: 'faculty', zone: 'Facilities', coordinates: { latitude: 2.9999, longitude: 101.7210 }, tags: ['religious', 'admin'] },

  // == Restaurants & Cafes ==
  { id: 'kafe_serumpun', name: 'Kafe Serumpun (K14)', type: 'restaurant', zone: 'Residential North', coordinates: { latitude: 2.9960, longitude: 101.7150 }, rating: 4.2, tags: ['cheap', 'local-food', 'college-cafe'] },
  { id: 'warung_pak_mat', name: 'Warung Pak Mat Roti Canai', type: 'restaurant', zone: 'External', coordinates: { latitude: 3.0060, longitude: 101.7240 }, rating: 4.8, tags: ['cheap', 'nasi-lemak', 'highly-rated', 'breakfast'] },
  { id: 'foodcourt_fem', name: 'Food Court (FEM)', type: 'restaurant', zone: 'Academic South', coordinates: { latitude: 3.0018, longitude: 101.7258 }, rating: 4.0, tags: ['variety', 'student-price', 'lunch'] },
  { id: 'kafe_kejuruteraan', name: 'Kafe Kejuruteraan', type: 'restaurant', zone: 'Academic North', coordinates: { latitude: 3.0068, longitude: 101.7228 }, rating: 3.9, tags: ['lunch', 'local-food'] },
  { id: 'kafe_kosass', name: 'Kafe KOSASS', type: 'restaurant', zone: 'Residential South', coordinates: { latitude: 2.9955, longitude: 101.7302 }, rating: 4.1, tags: ['breakfast', 'cheap', 'college-cafe'] },
  { id: 'bake_and_take', name: 'Bake and Take', type: 'restaurant', zone: 'Academic North', coordinates: { latitude: 3.0055, longitude: 101.7235 }, rating: 4.5, tags: ['bakery', 'coffee', 'pastry'] },
  
  // == Bus Stops (Mock) ==
  { id: 'bs_k14', name: 'Bus Stop Kolej 14', type: 'bus_stop', zone: 'Residential North', coordinates: { latitude: 2.9958, longitude: 101.7147 }, tags: ['bus-stop'] },
  { id: 'bs_fskTM', name: 'Bus Stop FSKTM', type: 'bus_stop', zone: 'Academic North', coordinates: { latitude: 3.0052, longitude: 101.7233 }, tags: ['bus-stop'] },
  { id: 'bs_library', name: 'Bus Stop Library', type: 'bus_stop', zone: 'Central Admin', coordinates: { latitude: 3.0032, longitude: 101.7223 }, tags: ['bus-stop'] },
  { id: 'bs_kosass', name: 'Bus Stop KOSASS', type: 'bus_stop', zone: 'Residential South', coordinates: { latitude: 2.9961, longitude: 101.7301 }, tags: ['bus-stop'] }
];

export const transport_rules: TransportRule[] = [
  { origin_zone: 'Residential North', destination_zone: 'Academic North', recommended_bus: 'Bus K14/K12', estimated_time: '~10-15 mins' },
  { origin_zone: 'Academic North', destination_zone: 'Residential North', recommended_bus: 'Bus K14/K12', estimated_time: '~10-15 mins' },
  { origin_zone: 'Residential South', destination_zone: 'Academic South', recommended_bus: 'Bus KTP/KPZ', estimated_time: '~5-10 mins' },
  { origin_zone: 'Academic South', destination_zone: 'Residential South', recommended_bus: 'Bus KTP/KPZ', estimated_time: '~5-10 mins' },
  { origin_zone: 'Residential North', destination_zone: 'Central Admin', recommended_bus: 'Bus UPM-Laluan A', estimated_time: '~10 mins' },
  { origin_zone: 'Central Admin', destination_zone: 'Residential North', recommended_bus: 'Bus UPM-Laluan A', estimated_time: '~10 mins' },
  { origin_zone: 'Residential South', destination_zone: 'Academic North', recommended_bus: 'Multiple Buses (transfer needed)', estimated_time: '~20-25 mins' },
  { origin_zone: 'Academic North', destination_zone: 'Academic South', recommended_bus: 'Campus Connector', estimated_time: '~5-8 mins' },
  { origin_zone: 'Academic South', destination_zone: 'Academic North', recommended_bus: 'Campus Connector', estimated_time: '~5-8 mins' },
];

// FIX: Add missing mock data
export const mockBuildings: Building[] = [
  {
    id: 'fsktm_building',
    name: 'FSKTM Main Building',
    departments: ['Computer Science', 'Software Engineering'],
    facilities: ['Computer Labs', 'Lecture Halls', 'Cafe'],
    hours: '8:00 AM - 10:00 PM',
    position: { top: '35%', left: '60%' },
  },
  {
    id: 'library_building',
    name: 'PSAS Library',
    departments: [],
    facilities: ['Reading Area', 'Discussion Rooms', 'Printing Services'],
    hours: '8:30 AM - 11:00 PM',
    position: { top: '55%', left: '45%' },
  },
  {
    id: 'k14_building',
    name: 'Kolej 14',
    departments: [],
    facilities: ['Residential Rooms', 'Cafeteria', 'Common Area'],
    hours: '24/7 (for residents)',
    position: { top: '75%', left: '25%' },
  }
];

export const mockBusLines: Bus[] = [
  {
    id: 'B01',
    lineNumber: 'Bus K14/K12/K13/KTAG',
    nextStop: 'FSKTM',
    eta: 3,
    confidence: 92,
    status: BusStatus.OnTime,
    stops: [
        { name: 'Kolej 14', eta: null },
        { name: 'FSKTM', eta: 3 },
        { name: 'Library', eta: 7 },
        { name: 'Engineering Faculty', eta: 11 },
        { name: 'Kolej 14', eta: 15 },
    ],
    position: { top: '40%', left: '50%' },
  },
  {
    id: 'B02',
    lineNumber: 'Bus KTP/KPZ',
    nextStop: 'Library',
    eta: 5,
    confidence: 88,
    status: BusStatus.Delayed,
    stops: [
        { name: 'Engineering Faculty', eta: null },
        { name: 'Kolej 14', eta: null },
        { name: 'FSKTM', eta: null },
        { name: 'Library', eta: 5 },
        { name: 'Engineering Faculty', eta: 9 },
    ],
    position: { top: '60%', left: '30%' },
  },
  {
    id: 'B03',
    lineNumber: 'Bus K10',
    nextStop: 'Kolej 14',
    eta: 1,
    confidence: 95,
    status: BusStatus.Early,
    stops: [
        { name: 'FSKTM', eta: null },
        { name: 'Kolej 14', eta: 1 },
        { name: 'FSKTM', eta: 6 },
    ],
    position: { top: '20%', left: '70%' },
  }
];
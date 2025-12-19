import { Drug, Warehouse, MarketItem, RegistrationRequest, User, UserRole, Order } from './types';

export const MOCK_WAREHOUSES: Warehouse[] = [
  { id: 'w_raya', name: 'شركة الراية فارم', rating: 4.9, lastUpdated: '02:42 م', integrationType: 'PDF' },
  { id: 'w1', name: 'مخازن المتحدة للأدوية', rating: 4.8, lastUpdated: '10:30 ص', integrationType: 'ORGASOFT' },
  { id: 'w2', name: 'مخزن الشفاء', rating: 4.2, lastUpdated: '09:15 ص', integrationType: 'EXCEL' },
  { id: 'w3', name: 'مجموعة فارما مصر', rating: 4.5, lastUpdated: '10:55 ص', integrationType: 'ORGASOFT' },
];

export const MOCK_USERS: User[] = [
  {
    id: 'admin_1',
    name: 'مدير النظام',
    phone: '01000000000',
    password: 'admin123', 
    role: UserRole.ADMIN,
    status: 'APPROVED'
  },
  {
    id: 'user_pharma_1',
    name: 'صيدلية الحياة',
    phone: '01234567890',
    password: '123456',
    role: UserRole.PHARMACY,
    status: 'APPROVED'
  },
  {
    id: 'user_warehouse_1',
    name: 'مخازن المتحدة',
    phone: '01111111111',
    password: '123456',
    role: UserRole.WAREHOUSE,
    status: 'APPROVED'
  }
];

export const MOCK_ORDERS: Order[] = [
  { 
    id: 'INV-2024-001', 
    pharmacyId: 'user_pharma_1',
    pharmacyName: 'صيدلية الحياة', 
    itemsCount: 15, 
    totalAmount: 3200, 
    status: 'PENDING', 
    orderDate: 'منذ 10 دقيقة',
    invoiceRequested: false,
    details: [
      { name: 'اوجمنتين ١ جم', qty: 10, price: 210 },
      { name: 'بانادول اكسترا', qty: 5, price: 108 }
    ]
  },
  { 
    id: 'INV-2024-002', 
    pharmacyId: 'other_pharma',
    pharmacyName: 'صيدلية النور', 
    itemsCount: 8, 
    totalAmount: 1450, 
    status: 'COMPLETED', 
    orderDate: 'منذ 45 دقيقة',
    invoiceRequested: true,
    details: [
      { name: 'كونكور ٥ مجم', qty: 20, price: 72 }
    ]
  },
  { 
    id: 'INV-2024-003', 
    pharmacyId: 'other_pharma_2',
    pharmacyName: 'صيدلية الشفاء', 
    itemsCount: 22, 
    totalAmount: 8900, 
    status: 'PROCESSING', 
    orderDate: 'منذ 1 ساعة',
    invoiceRequested: false,
    details: [
      { name: 'لانتوس سوليستار', qty: 5, price: 1244 },
      { name: 'نكسيوم ٤٠', qty: 10, price: 294 }
    ]
  }
];

export const MOCK_DRUGS: Drug[] = [
  {
    id: 'd_atrovent',
    tradeName: 'اتروفنت ٥٠٠ مجم ٢٠ فيال',
    scientificName: 'Ipratropium Bromide',
    manufacturer: 'Boehringer',
    type: 'استنشاق',
    offers: [
      { warehouseId: 'w_raya', price: 286, discount: 10, bonus: '', stockStatus: 'AVAILABLE', lastUpdated: '02:42 م' },
      { warehouseId: 'w1', price: 286, discount: 8, bonus: '', stockStatus: 'AVAILABLE', lastUpdated: '10:30 ص' },
    ]
  },
  {
    id: 'd_augmentin_1g',
    tradeName: 'اوجمنتین اقراص ١ جم',
    scientificName: 'Amoxicillin + Clavulanic Acid',
    manufacturer: 'GSK',
    type: 'اقراص',
    offers: [
      { warehouseId: 'w_raya', price: 210, discount: 25, bonus: '', stockStatus: 'AVAILABLE', lastUpdated: '02:42 م' },
      { warehouseId: 'w1', price: 210, discount: 20, bonus: '', stockStatus: 'LOW', lastUpdated: '10:30 ص' },
    ]
  }
];

export const MOCK_MARKET_ITEMS: MarketItem[] = [
    {
        id: 'm1',
        sellerName: 'صيدلية النور',
        tradeName: 'أوجمانتين 1 جم',
        quantity: 10,
        expiryDate: '12/2025',
        originalPrice: 210,
        sellingPrice: 180,
        description: 'متوفر 10 علب بحالة ممتازة - انتهاء بعيد',
        location: 'مدينة نصر',
        imageUrl: 'https://placehold.co/400x300?text=Augmentin',
        postedAt: 'منذ 2 ساعة'
    }
];

export const MOCK_REGISTRATION_REQUESTS: RegistrationRequest[] = [
    {
        id: 'req_1',
        name: 'صيدلية المستقبل',
        type: 'PHARMACY',
        licenseNumber: '123456',
        location: 'الجيزة - الدقي',
        requestDate: '2023-10-25',
        status: 'PENDING',
        contactPhone: '01010101010',
        password: 'password123'
    }
];
import { Router } from 'express';

export const factoryRouter = Router();

// GET /api/factory/specs
factoryRouter.get('/specs', (req, res) => {
  res.json({
    fabricGlossary: [
      {
        term: 'Lea (lea count)',
        meaning: 'A yarn length measurement system',
        tellsYou: 'Fineness of yarn (mainly linen/cotton systems)',
        use: 'To know how thin or fine the yarn is',
      },
      {
        term: 'Yarn Count (Ne, Nm, Tex, Denier)',
        meaning: 'Yarn thickness measurement',
        tellsYou: 'How thick or thin the yarn is',
        use: 'Selecting yarn for different fabrics',
      },
      {
        term: 'GSM',
        meaning: 'Grams per Square Meter',
        tellsYou: 'Fabric weight',
        use: 'Tells if fabric is light (<200), medium (200-270), or heavy (280+)',
      },
      {
        term: 'SPI',
        meaning: 'Stitches Per Inch',
        tellsYou: 'Number of stitches in one inch of seam',
        use: 'Controls seam density, durability, and strength',
      },
      {
        term: 'EPI',
        meaning: 'Ends Per Inch',
        tellsYou: 'Number of warp threads per inch',
        use: 'Determines fabric tightness and drape',
      },
      {
        term: 'PPI',
        meaning: 'Picks Per Inch',
        tellsYou: 'Number of weft threads per inch',
        use: 'Determines fabric density and opacity',
      },
      {
        term: 'Warp',
        meaning: 'Lengthwise yarn in fabric',
        tellsYou: 'Main supporting yarn direction',
        use: 'Gives vertical strength and dimensional stability',
      },
      {
        term: 'Weft',
        meaning: 'Crosswise yarn in fabric',
        tellsYou: 'Filling yarn direction',
        use: 'Gives width, comfort stretch, and hand feel',
      },
      {
        term: 'Twist (TPM / TPI)',
        meaning: 'Turns per meter / inch in yarn',
        tellsYou: 'Yarn strength and surface appearance',
        use: 'More twist = stronger & anti-pilling, but firmer hand feel',
      },
      {
        term: 'Width',
        meaning: 'Fabric width (44", 58", 60")',
        tellsYou: 'Fabric usable cutting size',
        use: 'Needed for garment pattern marker & meter calculations',
      },
    ],
    machinery: [
      {
        id: 'mach_1',
        type: 'Single Head Computerized Multi-Needle Embroidery',
        purpose: 'Heavy chest logos, detailed sleeve artwork, cap and hoodie embroidery',
        priceRangeINR: '₹3,50,000 - ₹7,00,000',
        recommendedBrands: 'Fortever / Ricoma / Brother PR680W',
        supplierLocations: 'Tushar Impex (Chickpet), Krishna Sewing Solutions (Magadi Road, Bengaluru)',
      },
      {
        id: 'mach_2',
        type: 'Direct to Garment (DTG) Digital Printer',
        purpose: 'High-end digital graphics printed directly into 100% cotton fabric (240-280 GSM)',
        priceRangeINR: '₹3,50,000 - ₹14,00,000',
        recommendedBrands: 'Epson SureColor F2130 / Brother GTX Pro / Audley Hybrid DTG',
        supplierLocations: 'Excel Peripherals Point (Mission Road), Star Industries (Bengaluru)',
      },
      {
        id: 'mach_3',
        type: 'High-Speed Single Needle Lockstitch Machine',
        purpose: 'Primary factory workhorse for stitching 90% of shirts, trousers, custom apparel',
        priceRangeINR: '₹18,500 - ₹23,000',
        recommendedBrands: 'Jack F4 / Juki DDL-8100',
        supplierLocations: 'Sri Vinayaka Overseas, Sahara Sewing Machine (Dispensary Road, Bengaluru)',
      },
      {
        id: 'mach_4',
        type: 'Heavy-Duty Walking Foot Industrial Machine',
        purpose: 'Cleanly punch through thick denim (14.5oz+), leather trims, and heavy canvas',
        priceRangeINR: '₹32,000 - ₹36,000',
        recommendedBrands: 'Jack H2 / Juki Heavy Series',
        supplierLocations: 'Sahara Sewing Machine / Sri Vinayaka Overseas (Bengaluru)',
      },
      {
        id: 'mach_5',
        type: '5-Thread High-Speed Overlock Machine',
        purpose: 'Finish internal garment edges professionally so threads do not fray or unravel',
        priceRangeINR: '₹26,000 - ₹32,000',
        recommendedBrands: 'Jack E4 / Siruba 747',
        supplierLocations: 'Tushar Impex / Sahara Sewing Machine (Bengaluru)',
      },
      {
        id: 'mach_6',
        type: 'Industrial Cutting Machine (Straight Knife)',
        purpose: 'Cuts through 50 to 100 stacked fabric layers at once using cardboard stencils',
        priceRangeINR: '₹16,000 - ₹22,000',
        recommendedBrands: 'Eastman (6-inch or 8-inch)',
        supplierLocations: 'Available universally with sewing machine dealers on Dispensary Road, Bengaluru',
      },
      {
        id: 'mach_7',
        type: 'Industrial Vacuum Ironing Table with Steam Boiler',
        purpose: 'Sucks steam away instantly to lock precise, crisp creases onto completed clothing',
        priceRangeINR: '₹18,000 - ₹25,000',
        recommendedBrands: 'Ramsons / Pengu / Local Industrial Assembly',
        supplierLocations: 'Ramsons Garment Machinery (Peenya Industrial Area, Bengaluru)',
      },
    ],
    floorPlan: {
      groundFloor: [
        { element: 'Left & Back Walls', dimension: '4.5" thickness', notes: 'Exterior perimeter (Shared)' },
        { element: 'Right & Front Walls', dimension: '9" thickness', notes: 'Exterior perimeter (Load bearing)' },
        { element: 'Staircase', dimension: '72" x 72" (Rear Right)', notes: 'U-Shape, 3ft wide steps, going UP' },
        { element: 'Changing Room', dimension: '42" x 42" (Rear Left)', notes: 'Next to stairs, opening toward cash desk' },
        { element: 'Washroom', dimension: '42" x 30" (Rear Left)', notes: 'Tucked behind changing room' },
        { element: 'Cash Desk', dimension: '48" W x 24" D', notes: 'Placed 7 feet from the back wall' },
        { element: 'Display Racks', dimension: '24" Depth (Left Wall)', notes: 'Continuous run starting 3ft from entrance' },
      ],
      firstFloor: [
        { element: 'Staircase Void', dimension: '72" x 72" (Rear Right)', notes: 'Cutout from ground floor, going DOWN' },
        { element: 'Cutting Table', dimension: '48" W x 96" L', notes: 'Dead center of room. 3ft clearance all sides' },
        { element: 'Sewing Stations', dimension: '48" W x 24" D (each)', notes: 'Array of 3 along the left wall' },
        { element: 'Printing Station', dimension: '72" W x 30" D', notes: 'Front wall (South). Add exhaust/vent symbol' },
        { element: 'Storage Shelves', dimension: '18" Depth', notes: 'Continuous run along the right wall' },
      ],
    },
  });
});

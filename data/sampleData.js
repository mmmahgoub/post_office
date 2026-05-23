export const initialPOBoxes = [
  {
    number: 'BOX101',
    phone: '5551001',
    parcels: [
      {
        id: 'p1',
        tracking: 'QP123456789',
        summary: 'Electronics - delivered',
        destination: 'P.O. Box BOX101',
        trace: [
          { time: '2026-05-10 09:00', location: 'Doha Hub', status: 'Received' },
          { time: '2026-05-12 14:00', location: 'Local Depot', status: 'Out for delivery' },
          { time: '2026-05-12 18:30', location: 'P.O. Box BOX101', status: 'Delivered' }
        ]
      }
    ],
    incoming: [
      {
        id: 'p2',
        tracking: 'QP987654321',
        summary: 'Books - in transit',
        destination: 'P.O. Box BOX101',
        currentLocation: 'On truck - en route',
        trace: [
          { time: '2026-05-15 08:00', location: 'Origin Country', status: 'Shipped' },
          { time: '2026-05-18 10:00', location: 'Doha Hub', status: 'In transit' }
        ]
      }
    ]
  },
  {
    number: 'BOX202',
    phone: '5552002',
    parcels: [],
    incoming: []
  }
];

export const samplePOBoxTemplate = {
  number: 'BOX999',
  phone: '00000000',
  parcels: [],
  incoming: [
    {
      id: 'demo1',
      tracking: 'DEMO0001',
      summary: 'Demo parcel',
      destination: 'P.O. Box BOX999',
      currentLocation: 'Inbound',
      trace: [{ time: '2026-05-20 10:00', location: 'Demo Hub', status: 'Processing' }]
    }
  ]
};

import { render, waitFor } from '@testing-library/react';
import { StoreCatalog } from '../modules/storefront/StoreCatalog';
import { db } from '../modules/offline/db';
import type { VirtualStore } from '../modules/storefront/types';

const store: VirtualStore = {
  id: 'store-1',
  name: 'Campus Store',
  hostName: 'Store Host',
  hostStudentId: '2023-00001',
  vendorOrigin: 'Commercial Center',
  defaultConvenienceFee: 35,
  markupPercentage: 10,
  rating: 5,
  isOpen: true,
};

describe('StoreCatalog store caching', () => {
  it('saves the store record locally while online', async () => {
    render(<StoreCatalog store={store} products={[]} />);

    await waitFor(async () => {
      const saved = await db.stores.get('store-1');
      expect(saved?.name).toBe('Campus Store');
      expect(saved?.isActive).toBe(true);
    });
  });
});
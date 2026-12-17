export type CatalogDevice = {
  id: string;
  slug: string;
  name: string;
  image_url: string | null;
  description: string | null;
  badge: string | null;
  price: number | string | null;
};

export type AdminCatalogDevice = CatalogDevice & {
  is_visible: boolean;
  sort_order: number;
};

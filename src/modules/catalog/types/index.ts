export interface ProductResponse {
  id: string;
  supplierCompanyId: string;
  categoryId: string;
  title: string;
  slug: string;
  description?: string;
  sku: string;
  retailAmount: number;
  wholesaleAmount?: number;
  currency: string;
  status: "DRAFT" | "ACTIVE" | "INACTIVE" | "ARCHIVED";
  attributes: Record<string, string>;
  images: { url: string; alt?: string }[];
}

export interface CategoryResponse {
  id: string;
  parentId?: string;
  name: string;
  slug: string;
  description?: string;
  active: boolean;
}

export interface AttributeDefinitionResponse {
  id: string;
  categoryId: string;
  name: string;
  label: string;
  type: "STRING" | "NUMBER" | "BOOLEAN" | "ENUM";
  required: boolean;
  options?: string[];
  sortOrder: number;
}

export interface ProductQuery {
  categoryId?: string;
  supplierCompanyId?: string;
  status?: string;
  search?: string;
  page?: number;
  size?: number;
}

export interface CreateProductRequest {
  categoryId: string;
  title: string;
  slug: string;
  description?: string;
  sku: string;
  retailAmount: number;
  wholesaleAmount?: number;
  currency: string;
  attributes?: Record<string, string>;
  images?: { url: string; alt?: string }[];
}

export interface UpdateProductRequest {
  title?: string;
  description?: string;
  retailAmount?: number;
  wholesaleAmount?: number;
  status?: string;
  attributes?: Record<string, string>;
  images?: { url: string; alt?: string }[];
}

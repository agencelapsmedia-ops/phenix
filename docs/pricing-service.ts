// Phoenix Pricing & Visibility Helpers (front-end friendly, dependency-free)
// Scope order: variant > product > category > brand > global
// Mode: markup/discount/fixed

export type Role = 'admin' | 'distributor' | 'electrician' | 'client';

export type PricingMode =
  | 'markup_percent'
  | 'markup_fixed'
  | 'discount_percent'
  | 'fixed_price';

export type PricingScope = 'global' | 'brand' | 'category' | 'product' | 'variant';

export interface PricingRule {
  id: string;
  scope: PricingScope;
  scopeId?: string | null; // brand/category/product/variant id
  role: Role;
  mode: PricingMode;
  value: number; // percent or fixed amount depending on mode
  priority: number; // higher wins within same scope
  isActive: boolean;
}

export interface PriceBase {
  currency: string;
  cost: number; // cost_base or variant cost
  price: number; // price_base or variant price
}

export interface PriceContext {
  productId?: string | null;
  variantId?: string | null;
  categoryId?: string | null;
  brand?: string | null;
}

export interface ResolvedPrice {
  currency: string;
  displayPrice: number;
  cost: number;
  profitAmount: number;
  profitPercent: number;
  ruleApplied?: PricingRule;
}

const scopeRank: Record<PricingScope, number> = {
  variant: 5,
  product: 4,
  category: 3,
  brand: 2,
  global: 1,
};

function applies(rule: PricingRule, ctx: PriceContext): boolean {
  if (!rule.isActive) return false;
  switch (rule.scope) {
    case 'variant':
      return !!rule.scopeId && ctx.variantId === rule.scopeId;
    case 'product':
      return !!rule.scopeId && ctx.productId === rule.scopeId;
    case 'category':
      return !!rule.scopeId && ctx.categoryId === rule.scopeId;
    case 'brand':
      return !!rule.scopeId && ctx.brand === rule.scopeId;
    case 'global':
      return true;
    default:
      return false;
  }
}

function applyRule(basePrice: number, rule: PricingRule): number {
  switch (rule.mode) {
    case 'markup_percent':
      return basePrice * (1 + rule.value / 100);
    case 'markup_fixed':
      return basePrice + rule.value;
    case 'discount_percent':
      return basePrice * (1 - rule.value / 100);
    case 'fixed_price':
      return rule.value;
    default:
      return basePrice;
  }
}

export function resolvePrice(params: {
  role: Role;
  base: PriceBase;
  rules: PricingRule[];
  context: PriceContext;
}): ResolvedPrice {
  const { role, base, rules, context } = params;

  // filter by role + applicability
  const candidates = rules.filter(
    (r) => r.role === role && applies(r, context),
  );

  // pick best by scope rank then priority (descending)
  const best = candidates.sort((a, b) => {
    const r = scopeRank[b.scope] - scopeRank[a.scope];
    if (r !== 0) return r;
    return b.priority - a.priority;
  })[0];

  const displayPrice = best ? applyRule(base.price, best) : base.price;
  const profitAmount = displayPrice - base.cost;
  const profitPercent = displayPrice > 0 ? (profitAmount / displayPrice) * 100 : 0;

  return {
    currency: base.currency,
    displayPrice,
    cost: base.cost,
    profitAmount,
    profitPercent,
    ruleApplied: best,
  };
}

// Visibility helper: shop visibility does not remove product from transaction catalog
export function isShopVisible(product: { is_active: boolean; is_visible_shop: boolean }) {
  return product.is_active && product.is_visible_shop;
}


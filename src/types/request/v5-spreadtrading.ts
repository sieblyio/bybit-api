/**
 * @deprecated Bybit retires Spread Trading on 1 Dec 2026; these APIs go offline on that date.
 */
export interface GetSpreadInstrumentsInfoParamsV5 {
  symbol?: string;
  baseCoin?: string;
  limit?: number;
  cursor?: string;
}

/**
 * GET /v5/spread/max-qty
 * @deprecated Bybit retires Spread Trading on 1 Dec 2026; these APIs go offline on that date.
 */
export interface GetSpreadMaxQtyParamsV5 {
  symbol: string;
  /** 1: Buy, 2: Sell */
  side: '1' | '2';
  orderPrice: string;
}

/**
 * @deprecated Bybit retires Spread Trading on 1 Dec 2026; these APIs go offline on that date.
 */
export interface SubmitSpreadOrderParamsV5 {
  symbol: string;
  side: 'Buy' | 'Sell';
  orderType: 'Limit' | 'Market';
  qty: string;
  price: string;
  orderLinkId: string;
  timeInForce: 'IOC' | 'FOK' | 'GTC' | 'PostOnly';
}

/**
 * @deprecated Bybit retires Spread Trading on 1 Dec 2026; these APIs go offline on that date.
 */
export interface AmendSpreadOrderParamsV5 {
  symbol: string;
  orderId?: string;
  orderLinkId?: string;
  qty?: string;
  price?: string;
}

/**
 * @deprecated Bybit retires Spread Trading on 1 Dec 2026; these APIs go offline on that date.
 */
export interface GetSpreadOpenOrdersParamsV5 {
  symbol?: string;
  baseCoin?: string;
  orderId?: string;
  orderLinkId?: string;
  limit?: number;
  cursor?: string;
}
/**
 * @deprecated Bybit retires Spread Trading on 1 Dec 2026; these APIs go offline on that date.
 */
export interface GetSpreadOrderHistoryParamsV5 {
  symbol?: string;
  baseCoin?: string;
  orderId?: string;
  orderLinkId?: string;
  /**
   * Filter by order status. Undocumented in the endpoint parameter table; confirmed by Bybit's API announcement.
   * @see https://t.me/Bybit_API_Announcements/464
   */
  orderStatus?: 'Rejected' | 'Cancelled' | 'Filled';
  startTime?: number;
  endTime?: number;
  limit?: number;
  cursor?: string;
}

/**
 * @deprecated Bybit retires Spread Trading on 1 Dec 2026; these APIs go offline on that date.
 */
export interface GetSpreadTradeHistoryParamsV5 {
  symbol?: string;
  orderId?: string;
  orderLinkId?: string;
  startTime?: number;
  endTime?: number;
  limit?: number;
  cursor?: string;
}

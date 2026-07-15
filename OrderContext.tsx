import React, { createContext, useContext, useState } from "react";

export type Order = {
  id: string;
  name: string;
  qty: number;
  total: number;
  status: string;
  category?: string;
  time?: string;
};

type OrderContextType = {
  orders: Order[];

  addOrder: (order: Order) => void;

  finishOrder: (id: string) => void;
};

const OrderContext = createContext<OrderContextType | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  const addOrder = (order: Order) => {
    setOrders((prev) => [
      {
        ...order,

        time:
          order.time ??
          new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
          }),

        category: order.category ?? "Cafe Menu",
      },

      ...prev,
    ]);
  };

  const finishOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Pesanan Selesai",
            }
          : item,
      ),
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        finishOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrders harus digunakan di dalam OrderProvider");
  }

  return context;
}

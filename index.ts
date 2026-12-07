type DeliveryMethod = "pickup" | "courier";

interface Order {
    name: string;
    price: number;
    quantity: number;
    deliveryMethod: DeliveryMethod;
    urgent: boolean;
}

const stickerOrder: Order = {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    urgent: false
};

const tShirtOrder: Order = {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    urgent: true
};

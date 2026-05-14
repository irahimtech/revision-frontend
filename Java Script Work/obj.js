const product = {
    id: 101,
    name: "Wireless Gaming Mouse",
    brand: "Logitech",
    price: 59.99,
    isAvailable: true,
        // Nested Object (Object ke andar object)
    specifications: {
        color: "Matte Black",
        weight: "80g",
        sensor: "HERO 25K",
        batteryLife: "70 hours"
    },
    // Array (List of items)
    tags: ["gaming", "wireless", "pc-accessories", "rgb"],
    // Array of Objects (Bada data handle karne ke liye)
    reviews: [
        {
            userId: 501,
            username: "Ali_99",
            rating: 5,
            comment: "Best mouse for FPS games!",
            date: "2023-10-12"
        },
        {
            userId: 502,
            username: "Sara_Tech",
            rating: 4,
            comment: "Battery life is great, but a bit pricey.",
            date: "2023-10-15"
        }
    ],
    
    // Method (Function inside object)
    calculateDiscount: function(percent) {
        return this.price - (this.price * percent / 100);
    }
};

// Data access karne ka tareeka:
console.log(product.name);                   // Wireless Gaming Mouse
console.log(product.specifications.sensor);  // HERO 25K
console.log(product.reviews[0].comment);     // Best mouse for FPS games!

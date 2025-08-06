// Sample Menu Items
const menuItems = [
    {
        id: 1,
        name: "Chicken Biryani",
        price: 180,
        image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",
        category: "high-protein"
    },
    {
        id: 2,
        name: "Paneer Butter Masala",
        price: 150,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2014/11/paneer-butter-masala-recipe-2.jpg",
        category: "high-protein"
    },
    {
        id: 3,
        name: "Masala Dosa",
        price: 100,
        image: "https://www.andy-cooks.com/cdn/shop/articles/20241107042447-andy-20cooks-20-20dosa-20recipe-20.jpg?v=1732668887",
        category: "low-fat"
    },
    {
        id: 4,
        name: "Veg Pulao",
        price: 120,
        image: "https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg",
        category: "low-carb"
    },
    {
        id: 5,
        name: "Grilled Fish",
        price: 220,
        image: "https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg",
        category: "high-protein"
    },
    {
        id: 6,
        name: "Caesar Salad",
        price: 140,
        image: "https://images.pexels.com/photos/406152/pexels-photo-406152.jpeg",
        category: "low-carb"
    },
    {
        id: 7,
        name: "Steamed Vegetables",
        price: 110,
        image: "https://images.pexels.com/photos/4144234/pexels-photo-4144234.jpeg",
        category: "low-fat"
    },
    {
        id: 8,
        name: "Grilled Chicken Sandwich",
        price: 160,
        image: "https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg",
        category: "high-protein"
    },
    {
        id: 9,
        name: "Vegetable Soup",
        price: 90,
        image: "https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg",
        category: "low-fat"
    },
    {
        id: 10,
        name: "Fruit Bowl",
        price: 130,
        image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg",
        category: "low-carb"
    }
];

// Dietary Categories
const dietaryOptions = {
    "low-carb": [
        { id: 101, name: "Zucchini Noodles with Pesto", price: 160, image: "https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg", calories: 220, carbs: 8 },
        { id: 102, name: "Cauliflower Rice Bowl", price: 140, image: "https://images.pexels.com/photos/1143754/pexels-photo-1143754.jpeg", calories: 180, carbs: 10 },
        { id: 103, name: "Avocado & Egg Salad", price: 170, image: "https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg", calories: 240, carbs: 5 }
    ],
    "low-fat": [
        { id: 201, name: "Steamed Fish", price: 190, image: "https://images.pexels.com/photos/3655916/pexels-photo-3655916.jpeg", calories: 190, fat: 3 },
        { id: 202, name: "Tomato Basil Soup", price: 110, image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg", calories: 120, fat: 2 },
        { id: 203, name: "Grilled Vegetable Plate", price: 150, image: "https://images.pexels.com/photos/3026810/pexels-photo-3026810.jpeg", calories: 170, fat: 4 }
    ],
    "high-protein": [
        { id: 301, name: "Lentil Bowl", price: 160, image: "https://images.pexels.com/photos/5852331/pexels-photo-5852331.jpeg", calories: 280, protein: 18 },
        { id: 302, name: "Cottage Cheese Salad", price: 150, image: "https://images.pexels.com/photos/2862154/pexels-photo-2862154.jpeg", calories: 210, protein: 22 },
        { id: 303, name: "Chicken & Broccoli", price: 190, image: "https://images.pexels.com/photos/5718071/pexels-photo-5718071.jpeg", calories: 310, protein: 28 }
    ]
};

// Payment Methods
const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', image: 'cedit-card' },
    { id: 'upi', name: 'UPI', image: 'smartphone' },
    { id: 'wallet', name: 'Digital Wallet', image: 'wallet' },
    { id: 'cod', name: 'Cash on Delivery', image: 'rupee' }
];
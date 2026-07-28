use ('ecommerce');

db.products.updateMany(
    // {category: "Electronics"},// target
    // {$inc: {price: 100}}// update for only numerical data[inc]

    {category: "Electronics"},// target
    {$set: {stock: 80}}// update for any data[set]
);
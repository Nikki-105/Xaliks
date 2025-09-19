const categories = ['Minimal', 'Abstract', 'Quotes', 'Vintage', 'Streetwear', 'Graphic', 'Typography', 'Nature', 'Music', 'Sports'];
const colors = ['Black', 'White', 'Gray', 'Blue', 'Red', 'Green', 'Yellow', 'Purple', 'Orange', 'Pink', 'Navy', 'Brown'];
const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

const products = [];

for (let i = 1; i <= 100; i++) {
  const category = categories[Math.floor(Math.random() * categories.length)];
  const price = Math.floor(Math.random() * 500) + 300; // 300-800
  const mrp = price + Math.floor(Math.random() * 300) + 100; // price + 100-400
  const rating = (Math.random() * 1.5 + 3.5).toFixed(1); // 3.5-5.0
  const stock = Math.floor(Math.random() * 50) + 1; // 1-50
  const numColors = Math.floor(Math.random() * 3) + 1; // 1-3 colors
  const productColors = [];
  for (let j = 0; j < numColors; j++) {
    let color;
    do {
      color = colors[Math.floor(Math.random() * colors.length)];
    } while (productColors.includes(color));
    productColors.push(color);
  }

  const product = {
    id: `tee-${category.toLowerCase().substring(0, 3)}-${String(i).padStart(3, '0')}`,
    title: `${category} ${['Design', 'Art', 'Style', 'Print', 'Pattern'][Math.floor(Math.random() * 5)]} Tee ${i}`,
    price: price,
    mrp: mrp,
    rating: parseFloat(rating),
    stock: stock,
    category: category,
    colors: productColors,
    sizes: sizes.slice(0, Math.floor(Math.random() * 3) + 2), // 2-5 sizes
    thumb: "https://images.unsplash.com/photo-1520975914081-3a7a7a7a7a7a?q=80&w=1400&auto=format&fit=crop",
    description: `${category} design tee with premium quality.`,
    tags: [
      "240 GSM",
      "Unisex",
      "100% Cotton"
    ]
  };

  products.push(product);
}

console.log(JSON.stringify(products, null, 2));

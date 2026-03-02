let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phu kiện", inStock: true },
    { id: "P03", name: "Ban phím Cơ Keychron", price: 95, category: "Phu kiện", inStock: false },
    { id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phu kiện", inStock: true }
];
const filterSort = (array) => {
    let filterArray = array.filter(item => item.inStock === true);
    let sortArray = filterArray.toSorted((el1, el2) => {
        return el2.price - el1.price;
    });
    console.log(sortArray);
};
filterSort(products);

const filterCategory = (array) => {
    let filterArray = array.filter(item => item.category === "Phu kiện");
    let nameArray = [];
    filterArray.forEach(item => {
        nameArray.push(item.name);
    });
    console.log(nameArray);
};
filterCategory(products);

const sum = (array) => {
    let filterArray = array.filter(item => item.inStock === true);
    let sumPrice = filterArray.reduce((acc, item) => (acc += item.price), 0);
    console.log(sumPrice);
};
sum(products);
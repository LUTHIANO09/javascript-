const orders = [
 { id: "ORD-001", customer: "Amaka", date: "2026-01-05", items: [
 { name: "Wireless Mouse", category: "Electronics", qty: 2, price: 6500 },
 { name: "Notebook", category: "Stationery", qty: 5, price: 800 },
 ]},
 { id: "ORD-002", customer: "Tunde", date: "2026-01-07", items: [
 { name: "USB-C Cable", category: "Electronics", qty: 3, price: 2500 },
 ]},
 { id: "ORD-003", customer: "Amaka", date: "2026-02-02", items: [
 { name: "Water Bottle", category: "Lifestyle", qty: 1, price: 4500 },
 { name: "Notebook", category: "Stationery", qty: 2, price: 800 },
 { name: "Gel Pen Pack", category: "Stationery", qty: 4, price: 1200 },
 ]},
 { id: "ORD-004", customer: "Chidi", date: "2026-02-14", items: [
 { name: "Wireless Mouse", category: "Electronics", qty: 1, price: 6500 },
 { name: "Mouse Pad", category: "Electronics", qty: 1, price: 1800 },
 ]},
 { id: "ORD-005", customer: "Ngozi", date: "2026-02-20", items: [
 { name: "Water Bottle", category: "Lifestyle", qty: 2, price: 4500 },
 ]},
 { id: "ORD-006", customer: "Tunde", date: "2026-03-03", items: [
 { name: "Desk Lamp", category: "Lifestyle", qty: 1, price: 9500 },
 { name: "USB-C Cable", category: "Electronics", qty: 2, price: 2500 },
 { name: "Gel Pen Pack", category: "Stationery", qty: 1, price: 1200 },
 ]},
 { id: "ORD-007", customer: "Chidi", date: "2026-03-12", items: [
 { name: "Notebook", category: "Stationery", qty: 10, price: 800 },
 ]},
];


function formatNaira(amount) {
let d = '₦'+ amount.toFixed(2).toLocaleString();
return d
};

console.log(formatNaira(6500));


function orderTotal(order){
let qty = 0
order.items.map((x)=> 
qty += x.qty

);

let price = 0
order.items.map((x)=>
price += x.price
);

return price * qty


};

console.log(orderTotal(orders[0]));


// will be using if a conditrional statement to check orders if it has the following id,customer,items,qty, price
function isValidOrder(order) {
    return order.id && order.customer && order.items.every(x => x.qty > 0 && x.price > 0);
}

console.log(isValidOrder(orders[0]));


function getAllLineItems(orders) {
return orders.flatMap(order => order.items);

}

console.log(getAllLineItems(orders));

function totalUnitsSold(orders){
    sum = 0
    orders.map((order) =>order.items.map((item) => sum += item.qty ));
    return sum
}

console.log(totalUnitsSold(orders));

function totalRevenue(orders){
    return orders.reduce((sum,order) => sum + order.items.reduce((s,item) => s + item.price * item.qty,0),0);
} 

console.log(totalRevenue(orders));

// challenge Search & filter 

function ordersByCustomer(orders, name) {
    return orders.filter(order => order.customer === name);
}

console.log("orders by customer Amaka ", ordersByCustomer(orders, "Amaka"));

function findOrderById(orders, id) {
    return orders.find(order => order.id == id);
    
}

console.log(findOrderById(orders, "ORD-006") )

function itemsInCategory(orders, category) {
    return orders.flatMap(order => order.items.filter(item => item.category === category));
}

console.log(itemsInCategory(orders, "Electronics"))
console.log("the total orders with category electronics is " + itemsInCategory(orders, "Electronics").length)

function itemsOver(orders, minPrice){
    return orders.flatMap(order => order.items.filter(item => item.price > minPrice));
}

console.log("This is shows the price of item from ₦1000 and above",itemsOver(orders, 1000));
console.log("next line")

// challenge 4 Unique With Set

function uniqueCustomers(orders){
    return  [...new Set(orders.map(order => order.customer))];
}

console.log(uniqueCustomers(orders));

function uniqueProducts(orders) {
    return [...new Set(orders.flatMap(order => order.items.map(item => item.name)))];
}

console.log(uniqueProducts(orders));
console.log(uniqueProducts(orders).length);

function categoriesSold(orders) {
    return [...new Set(orders.flatMap(order => order.items.map(item => item.category)))];
}

console.log(categoriesSold(orders));


function customerCount(orders) {
    return [...new Set(orders.map(order => order.customer))].length;
}

console.log(customerCount(orders));

function revenuePerProduct(orders) {
    let result = new Map();

     orders.flatMap(order => order.items).forEach(item => {
        let itemRevenue = item.qty * item.price;

        if (result.has(item.name)) {
            result.set(item.name, result.get(item.name) + itemRevenue);
        } else {
            result.set(item.name, itemRevenue);
        }
    });

    return result;
}

console.log(revenuePerProduct(orders)); 
console.log( "Here is the revenue made from notebook only", revenuePerProduct(orders).get("Notebook"));


function ordersPerCustomer(orders){
    let result = new Map();
    orders.forEach(order => {
        if(result.has(order.customer)){
            result.set(order.customer, result.get(order.customer)+ 1);
        }else{
            result.set(order.customer , 1);
        }
    });
    return result;
}

console.log(ordersPerCustomer(orders));

function unitsPerCategory(orders){
    let result = new Map();

    orders.flatMap(order => order.items).forEach(item => {

        if (result.has(item.category)) {
            result.set(item.category, result.get(item.category) + item.qty);
        } else {
            result.set(item.category, item.qty);
        }
    });

    return result;
}
    

console.log(unitsPerCategory(orders));
console.log( "The total number of stationary here is " , unitsPerCategory(orders).get("Stationery"));


function revenuePerCategory(orders) {
    const revenue = new Map();

    orders.forEach(order => {
        order.items.forEach(item => {
            const total = item.price * item.qty;

            if (revenue.has(item.category)) {
                revenue.set(
                    item.category,
                    revenue.get(item.category) + total
                );
            } else {
                revenue.set(item.category, total);
            }
        });
    });

    return revenue;
}

console.log(revenuePerCategory(orders));


// CHALLENGE 6 RANK & PRINT 

function topProducts(orders, n){
    const products = [...revenuePerProduct(orders)];
    products.sort((a,b) => b[1] - a[1]);

    return products.slice(0, n);
}
console.log("here is the top 2 products", topProducts(orders, 2));



function bestCustomer(orders) {
    const spending = new Map();
    orders.forEach(order => {
        if (spending.has(order.customer)) {
            spending.set(order.customer, spending.get(order.customer) + order.items.reduce((total, item) => total + item.price * item.qty, 0));
        } else {
            spending.set(order.customer, order.items.reduce((total, item) => total + item.price * item.qty, 0));
        }
    });

    const customers = [...spending];
    customers.sort((a, b) => b[1] - a[1]);

    //return customers.map(([name, totalSpending]) => ({ name, totalSpending }) , 0,0);
    return customers[0][0];
}

console.log("the best customer with the higest spending is => " , bestCustomer(orders));


function printTopProducts(orders, n) {
     const products = topProducts(orders, n);
    products.forEach(([name, revenue], index) => {
        console.log(`${index + 1}. ${name} - ${formatNaira(revenue)}`);
    });

}

console.log("Here is the top 2 products");
printTopProducts(orders, 2);



console.log("===== SALES CONSOLE SUMMARY =====");

console.log("Total Revenue:  " + formatNaira(totalRevenue(orders)));
console.log("Orders:  " + orders.length);
console.log("Total Customers:  " + uniqueCustomers(orders).length);
console.log("Products Sold:  " + uniqueProducts(orders).length);
console.log("Best Customer:  " + bestCustomer(orders));

console.log("Top 3 products by revenue ")
console.log("Total Revenue Per Product:  " + printTopProducts(orders, 3));

console.log("Units Sold per category ")
console.log(unitsPerCategory(orders));


console.log("=================================");



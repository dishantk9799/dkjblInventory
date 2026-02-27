const jblProducts = [
    {
        productName: "JBL Tune 230NC TWS",
        img: "https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw75bb81eb/01.LS_JBL_Tune_Buds_2_ProductImage_Hero_Blue.png?sw=535&sh=535",
        category: "earbuds",
        price: 5999,
        stock: 25,
        rating: 4.5,
        description: "True wireless earbuds with Active Noise Cancellation."
    },
    {
        productName: "JBL Tune 760NC",
        img: "https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwed3b72ba/1.JBL_TUNE_760NC_Product%20Image_Hero_Black.png?sw=535&sh=535",
        category: "headphone",
        price: 6999,
        stock: 15,
        rating: 4.4,
        description: "Wireless over-ear headphones with ANC."
    },
    {
        productName: "JBL Flip 6",
        img: "https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw4e91d6eb/1_JBL_FLIP6_HERO_BLACK_29391_x2.png?sw=535&sh=535",
        category: "bluetooth speaker",
        price: 8999,
        stock: 20,
        rating: 4.8,
        description: "Portable waterproof Bluetooth speaker."
    }
];

if (!localStorage.getItem("jblProducts")) {
    localStorage.setItem("jblProducts", JSON.stringify(jblProducts));
}

let form = document.querySelector('form');

const editIndex = localStorage.getItem("editIndex");

if (editIndex !== null) {

    const products = JSON.parse(localStorage.getItem("jblProducts")) || [];
    const product = products[editIndex];

    if (product) {
        form.productName.value = product.productName;
        form.img.value = product.img;
        form.category.value = product.category;
        form.price.value = product.price;
        form.stock.value = product.stock;
        form.rating.value = product.rating;
        form.description.value = product.description;
    }
}


form.addEventListener('submit', function (e) {
    e.preventDefault();
    let products = JSON.parse(localStorage.getItem("jblProducts"));
    let obj = {
        productName: form.productName.value,
        img: form.img.value,
        category: form.category.value,
        price: form.price.value,
        stock: form.stock.value,
        rating: form.rating.value,
        description: form.description.value
    };
    if (editIndex !== null) {
        products[editIndex] = obj;
        localStorage.removeItem("editIndex");
    } else {
        products.push(obj);
    }

    localStorage.setItem("jblProducts", JSON.stringify(products));

    window.location.href = "products.html";
});

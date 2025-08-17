let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let search = document.getElementById("search");

let mood = "create";
let tmp;
// console.log (title,price,taxes, ads,discount,total,count,category,
//     submit,search,searchTitle,searchCategory);

//get total price
function getTotalPrice() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
  } else {
    total.innerHTML = " ";
    total.style.background = "#a00d02";
  }
}

//create product
let dataProduct;
if (localStorage.prodect != null) {
  dataProduct = JSON.parse(localStorage.prodect);
} else {
  dataProduct = [];
}

submit.onclick = function () {
  objectProduct = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };

  if (title.value != '' && price.value !=''&&category!='') 
  {
      if (mood === "create") {
    if (objectProduct.count > 1) {
      for (let i = 0; i < objectProduct.count; i++) {
        dataProduct.push(objectProduct);
      }
    } else {
      dataProduct.push(objectProduct);
    }
  } else if (mood == "update") {
    dataProduct[tmp] = objectProduct;
    count.style.display = "block";
    submit.innerHTML = "Create";
    mood = "create";
  }
  }
 


  //save local storge
  localStorage.setItem("prodect", JSON.stringify(dataProduct));
  clearInputs();
  ShowProducts();
};

//clear inputs
function clearInputs() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
  title.value = "";
  title.value = "";
}

//read

function ShowProducts() {
  getTotalPrice();
  let table = "";
  for (let i = 0; i < dataProduct.length; i++) {
    table += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataProduct[i].title}</td>
            <td>${dataProduct[i].price}</td>
            <td>${dataProduct[i].taxes}</td>
            <td>${dataProduct[i].ads}</td>
            <td>${dataProduct[i].total}</td>
            <td>${dataProduct[i].count}</td>
            <td>${dataProduct[i].category}</td>
            <td><button onclick="UpdateProduct(${i})" id="update">update</button></td>
            <td><button onclick="DeleteProduct(${i})"   id="delete">delete</button></td>
        </tr>
        `;
  }
  document.getElementById("tbody").innerHTML = table;

  if (dataProduct.length > 0) {
    let btnDeleteAll = document.getElementById("deleteAll");
    btnDeleteAll.innerHTML = `
            <button onclick ="DeleteAll()">DeleteAll(${dataProduct.length})</button>
            
            `;
  } else {
    let btnDeleteAll = document.getElementById("deleteAll");
    btnDeleteAll.innerHTML = "";
  }
}
ShowProducts();

//delete
function DeleteProduct(i) {
  dataProduct.splice(i, 1);

  localStorage.prodect = JSON.stringify(dataProduct);
  ShowProducts();
}

function DeleteAll() {
  localStorage.clear();
  dataProduct.splice(0);
  ShowProducts();
}

//update
function UpdateProduct(i) {
  title.value = dataProduct[i].title;
  price.value = dataProduct[i].price;
  taxes.value = dataProduct[i].taxes;
  ads.value = dataProduct[i].ads;

  category.value = dataProduct[i].category;
  submit.innerHTML = "Update";
  mood = "update";
  count.style.display = "none";
  getTotalPrice();
  tmp = i;

  scroll({
    top: 0,
    behavior: "smooth",
  });
}

//searsh
let searshMode = "Title";

function getSearshMode(id) {
  if (id == "searchTitle") {
    searshMode = "Title";
  } else {
    searshMode = "Category";
  }

  search.placeholder = "Searsh By " + searshMode;
}

function searchData(value) {
  let table = "";
  console.log(dataProduct[0].title);

  for (let i = 0; i < dataProduct.length; i++) {
    console.log(value);
    if (searshMode == "Title") {
      if (dataProduct[i].title.includes(value.toLowerCase())) {
        table += `
        <tr>
            <td>${i}</td>
            <td>${dataProduct[i].title}</td>
            <td>${dataProduct[i].price}</td>
            <td>${dataProduct[i].taxes}</td>
            <td>${dataProduct[i].ads}</td>
            <td>${dataProduct[i].total}</td>
            <td>${dataProduct[i].count}</td>
            <td>${dataProduct[i].category}</td>
            <td><button onclick="UpdateProduct(${i})" id="update">update</button></td>
            <td><button onclick="DeleteProduct(${i})"   id="delete">delete</button></td>
        </tr>
        `;
      }
    } else {
      if (dataProduct[i].category.includes(value.toLowerCase())) {
        table += `
        <tr>
            <td>${i}</td>
            <td>${dataProduct[i].title}</td>
            <td>${dataProduct[i].price}</td>
            <td>${dataProduct[i].taxes}</td>
            <td>${dataProduct[i].ads}</td>
            <td>${dataProduct[i].total}</td>
            <td>${dataProduct[i].count}</td>
            <td>${dataProduct[i].category}</td>
            <td><button onclick="UpdateProduct(${i})" id="update">update</button></td>
            <td><button onclick="DeleteProduct(${i})"   id="delete">delete</button></td>
        </tr>
        `;
      }
    }
  }

  document.getElementById("tbody").innerHTML = table;
}

const cl = console.log;

const flowerForm = document.getElementById("flowerForm");
const flowerNameControl = document.getElementById("flowerName");
const categoryControl = document.getElementById("category");
const colorControl = document.getElementById("color");
const priceControl = document.getElementById("price");
const quantityControl = document.getElementById("quantity");
const availabilityControl = document.getElementById("availability");

const flowerList = document.getElementById("flowerList");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");



// Database 

let flowerArr = [
    {
        flowerName: "Red Rose",
        category: "Rose",
        color: "Red",
        price: "50",
        quantity: "100",
        availability: "Available",
        flowerID: crypto.randomUUID()
    },
    {
        flowerName: "White Lily",
        category: "Lily",
        color: "White",
        price: "120",
        quantity: "40",
        availability: "Available",
        flowerID: crypto.randomUUID()
    },
    {
        flowerName: "Sunflower",
        category: "Sunflower",
        color: "Yellow",
        price: "80",
        quantity: "0",
        availability: "Out of Stock",
        flowerID: crypto.randomUUID()
    }
];


// Get Data from LocalStorage

if (localStorage.getItem("flowerArr")) {
    flowerArr = JSON.parse(localStorage.getItem("flowerArr"));
}
else {
    localStorage.setItem("flowerArr", JSON.stringify(flowerArr));
}


// Save Data in LocalStorage
function saveTolocalstorage() {
    localStorage.setItem("flowerArr", JSON.stringify(flowerArr));
}


// Read Functionality
function createList(arr) {

    let result = "";

    arr.forEach(ele => {

        result += `
        <li class="flower-item" id="${ele.flowerID}">

            <div class="d-flex justify-content-between flex-wrap">

                <div class="d-flex">

                    <div class="flower-icon">
                        <i class="fa-solid fa-fan"></i>
                    </div>

                    <div>
                        <h5>${ele.flowerName}</h5>

                        <p><strong>Category:</strong> ${ele.category}</p>

                        <p><strong>Color:</strong> ${ele.color}</p>

                        <p><strong>Price:</strong> ₹${ele.price}</p>

                        <p><strong>Quantity:</strong> ${ele.quantity}</p>

                        <p><strong>Availability:</strong> ${ele.availability}</p>
                    </div>

                </div>

                <div class="flower-actions">

                    <button type="button" class="btn edit-btn" data-id="${ele.flowerID}" onclick="onEdit(this)">
                        <i class="fa-solid fa-pen"></i> Edit
                    </button>

                    <button type="button" class="btn remove-btn" data-id="${ele.flowerID}" onclick="onRemove(this)">
                        <i class="fa-solid fa-trash"></i> Remove
                    </button>

                </div>

            </div>

        </li>`;
    });

    flowerList.innerHTML = result;
}

createList(flowerArr);


// Edit Functionality

function onEdit(ele){

    let Edit_Id = ele. getAttribute('data-id')

    let Edit_OBJ = flowerArr.find(flower => {return flower.flowerID == Edit_Id;
        
    });

    console.log(Edit_OBJ)
    
    flowerNameControl.value = Edit_OBJ.flowerName;

    categoryControl.value = Edit_OBJ.category;

    colorControl.value = Edit_OBJ.color;

    priceControl.value = Edit_OBJ.price;

    quantityControl.value = Edit_OBJ.quantity;

    availabilityControl.value = Edit_OBJ.availability;

    flowerForm.setAttribute('edit-id',Edit_Id);

    submitBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');

}
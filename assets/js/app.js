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
function onRemove(ele) {

    let getconfirm = confirm("Are you sure you want to remove this flower?");

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = flowerArr.findIndex(flower => {
            return flower.flowerID === REMOVE_ID;
        });

        if (removeIndex !== -1) {
            flowerArr.splice(removeIndex, 1);
        }

        localStorage.setItem("flowerArr", JSON.stringify(flowerArr));

        createList(flowerArr);

        Swal.fire({
            title: "Flower removed successfully!",
            icon: "success",
            timer: 3000
        });

    }

}

//Add functionality 

function onFlowerAdd(eve) {

    eve.preventDefault();

    let flowerObj = {
        flowerName: flowerNameControl.value,
        category: categoryControl.value,
        color: colorControl.value,
        price: priceControl.value,
        quantity: quantityControl.value,
        availability: availabilityControl.value,
        flowerID: crypto.randomUUID()
    };

    flowerArr.push(flowerObj);

    // saveTolocalstorage();
    localStorage.setItem("flowerArr", JSON.stringify(flowerArr));

    createList(flowerArr);

    flowerForm.reset();

    Swal.fire({
        title: "Flower added successfully!",
        icon: "success",
        timer: 3000
    });
}

flowerForm.addEventListener("submit", onFlowerAdd);
// update Functionality
function onupdate(){
    let update_Id=flowerForm.getAttribute('edit-id')
    console.log(update_Id)
    let update_Obj={
        flowerID:update_Id,
        flowerName:flowerNameControl.value,
        category:categoryControl.value,
        color:colorControl.value,
        price:priceControl.value,
        quantity:quantityControl.value,
        availability:availabilityControl.value,
        flowerList:flowerList.value
    }
    let getIndex=flowerArr.findIndex(e=>{
        return e.flowerID == update_Id
    })
    flowerArr[getIndex]=update_Obj
    flowerForm.reset()
    saveTolocalstorage()
    createList(flowerArr)
    submitBtn.classList.remove('d-none')
    updateBtn.classList.add('d-none')
    flowerForm.removeAttribute('edit_id')

}
updateBtn.addEventListener('click',onupdate)
// Edit Functionality

function onEdit(ele){

    let Edit_Id = ele.getAttribute('data-id')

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

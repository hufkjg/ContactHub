

var productNameInbut = document.getElementById("recipient-name");
var productNumberInbut = document.getElementById("recipient-numder");
var productEmailInbut = document.getElementById("recipient-email");
var productAddressInbut = document.getElementById("recipient-address");
var productGroupInbut = document.getElementById("recipient-group");
var productMessageInbut = document.getElementById("message-text");
var productFaultInbut = document.getElementById("checkDefault");
var productCheckedInbut = document.getElementById("checkChecked");
BtnUpdate = document.getElementById("btnUpdate");
BtnAdd = document.getElementById("btnAdd");
BtnDeleteFavorites = document.createElement("btnDeleteFavorites")
BtnAddFavorites = document.createElement("btnAddFavorites")
var cunterIndex;
var favoritesIndex;
var productList = []
var FavoritesList = []

if (localStorage.getItem("productList") != null) {
  productList = JSON.parse(localStorage.getItem("productList"))
  disblyProduct(productList)
  UpdateTotal()
  disblyEmergency()
}

// if (localStorage.getItem(" FavoritesList") != null) {
//   FavoritesList = JSON.parse(localStorage.getItem(" FavoritesList"))
//   disblyFavorites();
// }

function addProduct() {
  product = {
    name: productNameInbut.value,
    phoneNumber: productNumberInbut.value,
    Email: productEmailInbut.value,
    Address: productAddressInbut.value,
    Group: productGroupInbut.value,
    Message: productMessageInbut.value,
    Fault: productFaultInbut.value,
    Checked: productCheckedInbut.value,
    isFav: false
  }
  console.log(productList);
  productList.push(product);
  localStorage.setItem("productList", JSON.stringify(productList))
  disblyProduct(productList)
  UpdateTotal()
  clear()
}

function disblyProduct(list) {
  var cartona = "";

  for (var i = 0; i < list.length; i++) {
    cartona += ` <div class="col-5 ">
                <div class="border-2px rounded-4 overflow-hidden">
                  <div class="bg-white p-3 border-bottom">
                    <div class="d-flex">
                      <div
                        class="bg-primary text-white w-h-42px d-flex justify-content-center align-items-center text-white rounded-2 me-3 mt-1 sabow-prymare fw-bold">
                        <i>${productList[i].name[0].toUpperCase()}</i>
                      </div>
                      <div>
                        <p class="-mb-8 fw-semibold">${list[i].newName ? list[i].newName : list[i].name}</p>
                        <div class="d-flex">
                          <div
                            class="fs-12 mt-2 bg-primary-subtle text-primary w-h-25px d-flex justify-content-center align-items-center rounded-3">
                            <i class="fa-solid fa-phone"></i>
                          </div>
                          <span class="mt-2 ms-2 text-black-50">${list[i].newPhone ? list[i].newPhone : list[i].phoneNumber}</span>
                        </div>
                      </div>
                    </div>
                    <div class="d-flex align-items-center">
                      <div
                        class="text-violet w-h-25px fs-12 bg-purple-10 d-flex justify-content-center align-items-center mt-3 rounded-2">
                        <i class="fa-solid fa-envelope"></i>
                      </div>
                      <span class="mt-2 ms-2 text-black-50">${list[i].newEmail ? list[i].newEmail : list[i].Email}</span>
                    </div>
                    <div class="d-flex align-items-center">
                      <div
                        class="text-success w-h-25px fs-12 bg-success-subtle d-flex justify-content-center align-items-center mt-3 rounded-2">
                        <i class="fa-solid fa-location-dot"></i>
                      </div>
                      <span class="mt-2 ms-2 text-black-50">${list[i].Address}</span>
                    </div>
                    <div class="mt-2">
                      <span class="bg-warning-subtle text-warning px-2 rounded-2 fw-semibold fs-12">${list[i].Group}</span>
                      <span class="text-danger fw-semibold bg-danger-subtle p-1 rounded-2 fs-12"><i
                          class="fa-solid fa-heart-pulse"></i>${list[i].Checked}</span>
                    </div>
                  </div>
                  <div class="d-flex mt-3 justify-content-between">
                    <div class="p-2 pt-0 fs-12">
                      <button class="text-success bg-success-subtle border-0 w-h-35px rounded-3 me-2">
                        <i class="fa-solid fa-phone"></i>
                      </button>
                      <button class="text-violet bg-purple-10 border-0 w-h-35px rounded-3 btn-hover-orange">
                        <i class="fa-solid fa-envelope"></i>
                      </button>
                    </div>
                    <div class="p-2 pt-0 fs-12">
                      <button id="btnAddFavorites" onclick="addToFavorites(${i})" class="text-black-50 border-0 w-h-35px rounded-3 me-2 btn-hover-orange">
                        <i id="star${i}" class="fa-regular fa-star text-warning"></i>
                      </button>
                    
                      <button onclick="addToEmergency(${i})" class="text-black-50 bg border-0 w-h-35px rounded-3 me-2 btn-hover-red">
                        <i id="heart${i}" class="fa-regular fa-heart text-danger"></i>
                      </button>
                      <button onclick="getToUpdate(${i})" class="text-black-50 border-0 w-h-35px rounded-3 me-2 btn-hover-blue">
                        <i class="fa-solid fa-pen"></i>
                      </button>
                      <button onclick="disblyDelete(${i})" class="text-black-50 border-0 w-h-35px rounded-3 btn-hover-red">
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>`
  }
  document.getElementById("disbly").innerHTML = cartona
}


function clear() {

  productNameInbut.value = null
  productNumberInbut.value = null
  productEmailInbut.value = null
  productAddressInbut.value = null
  productGroupInbut.value = null
  productMessageInbut.value = null
  productFaultInbut.value = null
  productCheckedInbut.value = null
}


function disblyDelete(index) {

  productList.splice(index, 1)
  localStorage.setItem("productList", JSON.stringify(productList))
  disblyProduct(productList)
  UpdateTotal()
}

function getToUpdate(index) {
  cunterIndex = index;
  productNameInbut.value = productList[index].name
  productNumberInbut.value = productList[index].phoneNumber
  productEmailInbut.value = productList[index].Email
  productAddressInbut.value = productList[index].Address
  productGroupInbut.value = productList[index].Group
  productMessageInbut.value = productList[index].Message
  productFaultInbut.value = productList[index].Fault
  productCheckedInbut.value = productList[index].Checked

  BtnAdd.classList.add("d-none")
  BtnUpdate.classList.remove("d-none")
}

function Update() {
  productList[cunterIndex].name = productNameInbut.value
  productList[cunterIndex].phoneNumber = productNumberInbut.value
  productList[cunterIndex].Email = productEmailInbut.value
  productList[cunterIndex].Address = productAddressInbut.value
  productList[cunterIndex].Group = productGroupInbut.value
  productList[cunterIndex].Message = productMessageInbut.value
  productList[cunterIndex].Fault = productFaultInbut.value
  productList[cunterIndex].Checked = productCheckedInbut.value
  localStorage.setItem("productList", JSON.stringify(productList))
  disblyProduct(productList)
  clear()
  BtnAdd.classList.remove("d-none")
  BtnUpdate.classList.add("d-none")
}

function search(searchValue) {

  var searchList = [];
  for (var i = 0; i < productList.length; i++) {
    if (productList[i].name.includes(searchValue)) {
      productList[i].newName = productList[i].name.replace(searchValue, `<span class="text-danger">${searchValue}</span>`)
      searchList.push(productList[i])
    } else if (productList[i].phoneNumber.includes(searchValue)) {
      productList[i].newPhone = productList[i].phoneNumber.replace(searchValue, `<span class="text-primary">${searchValue}</span>`)
      searchList.push(productList[i])
    } else if (productList[i].Email.includes(searchValue)) {
      productList[i].newEmail = productList[i].Email.replace(searchValue, `<span class="text-violet">${searchValue}</span>`)
      searchList.push(productList[i])
    }
  }
  disblyProduct(searchList)
}

function addToFavorites(index) {
  
  icon = document.getElementById(`star${index}`)
  var salectedContact = productList[index]

  salectedContact.isFav = !salectedContact.isFav
  if (salectedContact.isFav) {
    icon.classList.replace("fa-regular", "fa-solid")
  } else {
    icon.classList.replace("fa-solid", "fa-regular")

  }


var  cunt =0;
for(var i= 0; i < productList.length; i++){
  if(productList[i].isFav)cunt++;
}

document.getElementById("FavoritesCunt").innerHTML = cunt;
  console.log(FavoritesList)
  document.getElementById("Fav").classList.add("d-none")
  disblyFavorites();


}



function disblyFavorites() {
  // console.log(index)

  var cartona = "";
  for (var i = 0; i < productList.length; i++) {
    if (productList[i].isFav) {
      cartona += `<div class="bg-black-10 d-flex p-2 rounded-3 justify-content-between my-3 ">
                  
                  <div class="d-flex">
                    <div
                      class="bg-primary text-white w-h-35px d-flex justify-content-center align-items-center text-white rounded-2 me-3 mt-1 sabow-prymare fw-bold">
                      <i>${productList[i].name[0].toUpperCase()}</i>
                    </div>
                    <div>
                      <span class="d-block -mb-8 fw-semibold">${productList[i].name}</span>
                      <span class="fs-12">${productList[i].phoneNumber}</span>
                    </div>
                  </div>
                  <div
                    class="bg-success-subtle text-success w-h-35px d-flex justify-content-center align-items-center rounded-2 fs-12 mt-1">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </div>`
    }
    
    
  }
  // localStorage.setItem(" FavoritesList", JSON.stringify( FavoritesList))

  document.getElementById("Favorites").innerHTML = cartona
}

function addToEmergency(index) {
  icon = document.getElementById(`heart${index}`)
  var salectedContact = productList[index]

  salectedContact.isFav = !salectedContact.isFav
  if (salectedContact.isFav) {
    icon.classList.replace("fa-regular", "fa-solid")
    document.getElementById("eme").classList.add("d-none")
  } else {
    icon.classList.replace("fa-solid", "fa-regular")
    document.getElementById("eme").classList.remove("d-none")
    
  }
  
  var cunt =0;
  for(var i = 0; i < productList.length; i++){
    if(productList[i].isFav){cunt++;
      
    }else{
      
    }
  }
  
  
  document.getElementById("emergencyCunt").innerHTML = cunt
  disblyEmergency()
}


function disblyEmergency() {
  // console.log(index)

  var cartona = "";
  for (var i = 0; i < productList.length; i++) {
    if (productList[i].isFav) {
      cartona += `<div class="bg-black-10 d-flex p-2 rounded-3 justify-content-between my-2">
                  <div class="d-flex">
                    <div
                      class="bg-primary text-white w-h-35px d-flex justify-content-center align-items-center text-white rounded-2 me-3 mt-1 sabow-prymare fw-bold">
                      <i>${productList[i].name[0].toUpperCase()}</i>
                    </div>
                    <div>
                      <span class="d-block -mb-8 fw-semibold">${productList[i].name}</span>
                      <span class="fs-12">${productList[i].phoneNumber}</span>
                    </div>
                  </div>
                  <div
                    class="bg-danger-subtle text-danger w-h-35px d-flex justify-content-center align-items-center rounded-2 fs-12 mt-1">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </div>`
    }
    
  }
  // localStorage.setItem(" FavoritesList", JSON.stringify( FavoritesList))

  document.getElementById("emergency").innerHTML = cartona

}

function UpdateTotal(){
  document.getElementById("total").innerHTML = productList.length
}


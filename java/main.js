


var fullNameInput = document.getElementById("FullName")
var phoneInput = document.getElementById("Phone")
var emailAddressInput = document.getElementById("emailAddress")
var addressInput = document.getElementById("address")
var groupInput = document.getElementById("groupInput")
var notesInput = document.getElementById("notes")
var contactImageInput = document.getElementById('avatarInput')
var btnAdd = document.getElementById('addBtn')
var btnUpdate = document.getElementById('updateBtn')
var favoritesCheckbox = document.getElementById('favoritesCheck')
var emergencyCheckbox = document.getElementById('emergencyCheck')
var currentIndex = 0
var searchInput = document.getElementById('searchInput')




var contactList =[]




// لو في داتا متخزنه 
if (localStorage.getItem("contacts")!= null){
    contactList = JSON.parse(localStorage.getItem("contacts"));
    displayData();
    updateStats();
    displayFavorites(); // تحديث المفضلات
    displayEmergency(); // تحديث الطوارئ
}



//add 
function addContact() {
    if (
        validationInputs(fullNameInput, 'msgName') &&
        validationInputs(phoneInput, 'msgPhone') &&
        validationInputs(emailAddressInput, 'msgAddress')
    ) {

 
let isExist = false;


for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].phone === phoneInput.value) {
        isExist = true; 
        break; 
    }
}


if (isExist) {
    Swal.fire({
        icon: 'warning',
        title: 'Duplicate Number!',
        text: 'This phone number already exists',
        confirmButtonColor: '#f59e0b'
    });
    return;
}


        var contacts = {
            name: fullNameInput.value,
            phone: phoneInput.value,
            emailAddress: emailAddressInput.value,
            address: addressInput.value,
            group: groupInput.value,
            note: notesInput.value
        };
        
        contactList.push(contacts);
        localStorage.setItem("contacts", JSON.stringify(contactList));
        displayData();
        clear();
        toggleAddContact();
        

       Swal.fire({
        icon: 'success',
        title: 'Done!',
        text: 'Contact added successfully',
        confirmButtonColor: '#7c3aed',
        timer: 2000,
        showConfirmButton: false
    });
    } else {
     
        Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Please fill all required fields correctly',
            confirmButtonColor: '#ef4444'
        });
    }
}




// Update Statistics
function updateStats() {
    // 1. تعريف العدادات
    let totalCount = contactList.length;
    let favoritesCount = 0;
    let emergencyCount = 0;

    // 2. حلقة واحدة لعد المفضلات والطوارئ (الأداء الأفضل)
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].isFavorite) favoritesCount++;
        if (contactList[i].isEmergency) emergencyCount++;
    }

    // 3. تحديث الـ HTML (بناءً على الترتيب في صفحتك)
    const statsH2 = document.querySelectorAll('.stat-card .stat-info h2');
    
    // تأكدي من وجود العناصر قبل التحديث
    if (statsH2.length >= 3) {
        statsH2[0].textContent = totalCount;
        statsH2[1].textContent = favoritesCount;
        statsH2[2].textContent = emergencyCount;
    }

    // 4. تحديث النص الوصفي
    const descriptionText = document.querySelector('.main-content h2 + p');
    if (descriptionText) {
        descriptionText.textContent = `Manage and organize your ${totalCount} contacts`;
    }
}

//يستقبل ال اندكس هنا 
function setUpdateInfo(index) {
    //روح للاراي طلع منها العنصر 
  currentIndex = index
let contact = contactList[index];
    // هطلع الداتا في الحقول 
    fullNameInput.value = contact.name;
    phoneInput.value = contact.phone;
    emailAddressInput.value = contact.emailAddress;
    addressInput.value = contact.address;
    groupInput.value = contact.group;
    notesInput.value = contact.note || "";

 // 3. إظهار الفورم (تغيير الـ style ليكون visible أو استدعاء دالتك)
    toggleAddContact(); 

  
  btnAdd.classList.add('d-none')
  btnUpdate.classList.remove('d-none')
}


//لما اضغط اعرف مين العنصر الي انا ضغط عليه واحذفه واحط الداتا الجديده مكانه
function updateContact(index) {


   
    // التحقق من صحة البيانات أولاً (Validation)
    // if (validationInputs(fullNameInput, 'msgName') && validationInputs(phoneInput, 'msgPhone')) {
        
   
     var contacts = {
            name: fullNameInput.value,
            phone: phoneInput.value,
            emailAddress: emailAddressInput.value,
            address: addressInput.value,
            group: groupInput.value,
            note: notesInput.value
        };
contactList.splice(  currentIndex   ,1,   contacts   )
      

localStorage.setItem("contacts", JSON.stringify(contactList));

       displayData();

         btnAdd.classList.remove('d-none')
         btnUpdate.classList.add('d-none')
        
       clear();
        
        // اقفل الفورم
        toggleAddContact();

        // إظهار رسالة النجاح بالسويت اليرت
  Swal.fire({
    icon: 'success',
    title: 'Updated Successfully!',
    text: 'The contact information has been updated in your list',
    timer: 1500,
    showConfirmButton: false,
    iconColor: '#7c3aed'
});
    }



// عشان تضاف في كارت ال favorite
function displayFavorites() {
    let cartona = ``;
    let favoritesContainer = document.querySelector('.empty-sidebar');
    let hasFavorites = false;

    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].isFavorite) {
            hasFavorites = true;
            
            cartona += `
            <div class="d-flex align-items-center justify-content-between p-2 mb-2 bg-light rounded-3">
                <div class="d-flex align-items-center gap-2">
                    <div class=" d-flex justify-content-center fav-icon align-items-center rounded-3 orange text-white" >
                        ${contactList[i].name.charAt(0).toUpperCase()}
                    </div>
                    
                    <div>
                        <h3 class="mb-0 text-start font-small" >${contactList[i].name}</h3>
                        <p class="text-muted">${contactList[i].phone}</p>
                    </div>
                </div>

                <button class="btn btn-light rounded-3 text-success p-2" >
                    <i class="fas fa-phone"></i>
                </button>
            </div>
            `;
        }
    }

    // عرض النتيجة
    favoritesContainer.innerHTML = hasFavorites ? cartona : '<p class="text-center text-muted">No favorites yet</p>';
}

function toggleFavorite(index) {
    // 1. عكس حالة المفضلة للعنصر المختار
    contactList[index].isFavorite = !contactList[index].isFavorite;
    
    // 2. حفظ المصفوفة بالكامل بعد التعديل في الـ LocalStorage
    localStorage.setItem("contacts", JSON.stringify(contactList));
    
    // 3. تحديث شاشة العرض الرئيسية (التي تحتوي على الكروت)
    displayData();
    
    // 4. تحديث الأرقام والإحصائيات (العدادات)
    updateStats();
    
    // 5. تحديث الـ Sidebar (دالة الـ Favorites الجديدة)
    displayFavorites();
}

// عشان تضاف في كارت ال emergency
function displayEmergency() {
    let cartona = ``;
    // تحديد الحاوية الثانية المخصصة للطوارئ
    let emergencyContainer = document.querySelector('.border-2.bg-white.rounded-4.mb-4:last-of-type .empty-sidebar');
    let hasEmergency = false;

    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].isEmergency) {
            hasEmergency = true;
            
            cartona += `
            <div class="d-flex align-items-center justify-content-between p-2 mb-2 bg-light rounded-3 shadow-sm">
                <div class="d-flex align-items-center gap-2">
                    <div class="d-flex justify-content-center align-items-center rounded-3 bg-danger text-white" 
                         style="width: 35px; height: 35px; font-weight: bold;">
                        ${contactList[i].name.charAt(0).toUpperCase()}
                    </div>
                    
                    <div>
                        <h3 class="mb-0 text-start" style="font-size: 0.85rem; font-weight: 600;">${contactList[i].name}</h3>
                        <p class="text-muted mb-0" style="font-size: 0.7rem;">${contactList[i].phone}</p>
                    </div>
                </div>

                <button class="btn btn-danger btn-sm rounded-3 p-1 px-2" onclick="window.location.href='tel:${contactList[i].phone}'">
                    <i class="fas fa-phone" style="font-size: 0.8rem;"></i>
                </button>
            </div>
            `;
        }
    }

    // عرض الكرتونة أو رسالة التنبيه في حال عدم وجود جهات اتصال طوارئ
    emergencyContainer.innerHTML = hasEmergency ? cartona : '<p class="text-center text-muted py-3">No emergency contacts</p>';
}

function toggleEmergency(index) {
    // 1. عكس حالة الطوارئ (true/false)
    contactList[index].isEmergency = !contactList[index].isEmergency;
    
    // 2. التخزين في الـ Local Storage
    localStorage.setItem("contacts", JSON.stringify(contactList));
    
    // 3. تحديث البيانات في كل الشاشات
    displayData();        // تحديث الكروت الرئيسية
    updateStats();       // تحديث العدادات
    displayEmergency();   // تحديث قائمة الطوارئ الجانبية فوراً
}



//clear form
function clear(){
    fullNameInput.value = null
     phoneInput.value = null
     emailAddressInput.value = null
     addressInput.value = null
     groupInput.value = null
     notesInput.value = null
    //  contactImageInput.value = null 

    fullNameInput.classList.remove('is-valid', 'is-invalid');
    phoneInput.classList.remove('is-valid', 'is-invalid');
    emailAddressInput.classList.remove('is-valid', 'is-invalid');

   // إعادة الزرار لوضعه الطبيعي
    let submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.innerHTML = "Add Contact";
        submitBtn.setAttribute("onclick", "addContact()");
    }

}




//display data
function displayData(){
    let cartona = ``;
       let emptyState = document.getElementById('emptyState');
    if (contactList.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
    for ( let i =0; i<contactList.length ; i++){

// بيحدد الاول هو من ال fav / emerg

       let starClass = contactList[i].isFavorite ? 'text-warning' : '';
        let heartClass = contactList[i].isEmergency ? 'text-danger' : '';
        let starDisplay = contactList[i].isFavorite ? '' : 'd-none';
        let heartDisplay = contactList[i].isEmergency ? '' : 'd-none';
        
        cartona+= `
       <div class="col-12 col-md-6 mb-2">
<div class=" h-100 bg-white rounded-3 p-3 shadow">

        <div class="d-flex align-items-center mb-3">
            <div class="avatar-container position-relative ">
                <div id="avatarIcon" class="avatar d-flex justify-content-center align-items-center rounded-3 navy text-white fs-5 ">
                  ${contactList[i].name.charAt(0).toUpperCase()}</div>
                <div class="star-badge bg-warning rounded-circle d-flex justify-content-center align-items-center ${starDisplay}">
                    <i class="fas fa-star text-white"></i>
                </div>
                <div class="heart-badge bg-danger rounded-circle d-flex justify-content-center align-items-center ${heartDisplay}">
                    <i class="fas fa-heart text-white"></i>
                </div>
            </div>

        <!-- full name -->
        <div>
        <span class="ms-2 badge bg-info " >Index ${i+1} </span>
            <h2 class=" ms-3 m-0  fs-4">${contactList[i].name}</h2>
            </div>
        </div>
<!-- phone -->
        <div class=" mt-2">
            <div class="p-2 d-flex align-items-center ">
                <div class="info-icon  phone-icon me-2">
                    <i class="fas fa-phone"></i>
                </div>
                <div class="info-text">${contactList[i].phone}</div>
            </div>
<!-- email -->
            <div class="p-2 d-flex align-items-center">
                <div class="info-icon email-icon me-2">
                    <i class="fas fa-envelope"></i>
                </div>
                <div class="info-text">${contactList[i].emailAddress}</div>
            </div>
<!-- address -->
            <div class="p-2 d-flex align-items-center">
                <div class="info-icon  location-icon me-2">
                    <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="info-text">${contactList[i].address}</div>
            </div>
        </div>
<!-- group -->
        <div class="tags mt-3 d-flex">
        

<span class="tag rounded-3 p-2 tag-family ${(contactList[i].group)}">
    ${
       
        { '1': 'Family', '2': 'Friends', '3': 'Work', '4': 'School', '5': 'Other' }[contactList[i].group] 
        || contactList[i].group 
    }
</span>
            ${contactList[i].isEmergency ? '<span class="tag rounded-3 p-2 tag-emergency"><i class="fas fa-heart"></i> Emergency</span>' : ''}
        </div>

        <div class="action-buttons ">
            <div>
            <button class="action-btn">
                 <div class="info-icon  phone-icon me-2">
                    <i class="fas fa-phone"></i>
                </div>
            </button>
            <button class="action-btn">
                 <div class="info-icon email-icon me-2">
                    <i class="fas fa-envelope"></i>
                </div>
            </button>
</div>


<div>
        <button onclick="toggleFavorite(${i})" class="action-btn star me-2">
                            <i class="fas fa-star ${starClass}"></i>
                        </button>
                        <button onclick="toggleEmergency(${i})" class="action-btn heart">
                            <i class="fas fa-heart ${heartClass}"></i>
                        </button>
                   <!-- لما ادوس علي الزرار هنده علي setUpdateInfo هبعتلها ال اندكس الي انا واقفه عندو او الي انا ضغط عليه فا يروح للفانكشن فوق -->
<button onclick="setUpdateInfo(${i})" class="action-btn edit">
    <i class="fas fa-pen"></i>
</button>
            <button onclick="deleteContact(${i})" class="action-btn delete">
                <i class="fas fa-trash"></i>
            </button>
</div> 
        </div>
    </div> 
    </div>  
        `
    }

document.getElementById('rowData').innerHTML= cartona

}



//بيفتح الفورم ويقفلها
function toggleAddContact() {
    document.getElementById('addContactModal').classList.toggle('d-none');
}



//بيقفل من ال x
function hideAddContact() {

 document.getElementById('addContactModal').classList.add('d-none');
        }

    


// عايزه استخدم ال element في اني اسحب منو ال value(text) , id(regex)
function validationInputs(element , msgId){
var text = element.value;
var regex = {
    FullName : /^[a-zA-Z\s\.\-]{3,50}$/ ,
    Phone: /^(01)[0125]{1}[0-9]{8}$/ ,
    emailAddress: /^[\w\.-]+@[\w\.-]+\.\w{2,4}$/ 
}

//هستخدم ال id اني اجيب حاجه(property) من ال obj

var msg = document.getElementById(msgId);

if (regex[element.id].test(text) == true){ //هيعوض بالريجيكس في كل مره جوا ال [] ويعمل عليها ال if
    element.classList.add('is-valid');
    element.classList.remove ('is-invalid');
    msg.classList.add('d-none')
    return true;

}else { //notmatch
    element.classList.add ('is-invalid');
    element.classList.remove ('is-valid');
    msg.classList.remove('d-none')
    return false;
}

}



// بيمسح من الكرت نفسه
  function deleteContact(index) {
             Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            // Delete the contact
            contactList.splice(index, 1);
            localStorage.setItem("contacts", JSON.stringify(contactList));
            displayData();
            
          
            Swal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: 'Contact has been deleted.',
                confirmButtonColor: '#7c3aed',
                timer: 2000,
                showConfirmButton: false
            });
        }   
     });
}

//هي هي الديسبلاي بس مع شرط صغير 
function searchData() {

var regex = new RegExp(searchInput.value , "gi")


    var term = searchInput.value; // text user
    let cartona = ``;

    for (let i = 0; i < contactList.length; i++) {

        if (
            contactList[i].name.toLowerCase().includes(term.toLowerCase()) ||
            contactList[i].phone.toLowerCase().includes(term.toLowerCase()) ||
            contactList[i].emailAddress.toLowerCase().includes(term.toLowerCase())
        ) {
            
          
            let starClass = contactList[i].isFavorite ? 'text-warning' : '';
            let heartClass = contactList[i].isEmergency ? 'text-danger' : '';
            let starDisplay = contactList[i].isFavorite ? '' : 'd-none';
            let heartDisplay = contactList[i].isEmergency ? '' : 'd-none';
            
           
            let groupName = { '1': 'Family', '2': 'Friends', '3': 'Work', '4': 'School', '5': 'Other' }[contactList[i].group] || contactList[i].group;
            let groupClass = `tag-${groupName.toLowerCase()}`;

            cartona += `
            <div class="col-12 col-md-6 mb-2">
                <div class="h-100 bg-white rounded-3 p-3 shadow">
                    <div class="d-flex align-items-center mb-3">
                        <div class="avatar-container position-relative">
                            <div class="avatar d-flex justify-content-center align-items-center rounded-3 navy text-white fs-5">
                                

                            
                            ${contactList[i].name.charAt(0).toUpperCase()}
                            </div>
                            <div class="star-badge bg-warning rounded-circle d-flex justify-content-center align-items-center ${starDisplay}">
                                <i class="fas fa-star text-white"></i>
                            </div>
                            <div class="heart-badge bg-danger rounded-circle d-flex justify-content-center align-items-center ${heartDisplay}">
                                <i class="fas fa-heart text-white"></i>
                            </div>
                        </div>
                        <div>
                            <span class="ms-2 badge bg-info ">Index ${i + 1} </span>
                            
                                                        <!-- عشان اعمل هايلايت هاخد الي اليوزر بيكتبوا وابدل الي كتبوا بال span 
                                                        هدور في الاسم بالباترن الي جوا() لو لقيت الي بدور عليه هحطوا في span فيها الكلمه الي انت باعتها -->
                            <h2 class="ms-3 m-0 fs-4">${contactList[i].name.replace(regex,(match)=> `<span class="bg-warning">${match}</span>`)}</h2>
                        </div>
                    </div>

                    <div class="mt-2">
                        <div class="p-2 d-flex align-items-center">
                            <div class="info-icon phone-icon me-2"><i class="fas fa-phone"></i></div>
                            <div class="info-text">${contactList[i].phone.replace(regex,(match)=> `<span class="bg-warning">${match}</span>`)}</div>
                        </div>
                        <div class="p-2 d-flex align-items-center">
                            <div class="info-icon email-icon me-2"><i class="fas fa-envelope"></i></div>
                            <div class="info-text">${contactList[i].emailAddress.replace(regex,(match)=> `<span class="bg-warning">${match}</span>`)}</div>
                        </div>
                        <div class="p-2 d-flex align-items-center">
                            <div class="info-icon location-icon me-2"><i class="fas fa-map-marker-alt"></i></div>
                            <div class="info-text">${contactList[i].address}</div>
                        </div>
                    </div>

                    <div class="tags mt-3 d-flex align-items-center">
                        <span class="tag rounded-3 p-2 ${groupClass}">${groupName}</span>
                        ${contactList[i].isEmergency ? '<span class="tag rounded-3 p-2 tag-emergency ms-2"><i class="fas fa-heart"></i> Emergency</span>' : ''}
                    </div>

                    <div class="action-buttons mt-3 d-flex justify-content-between">
                        <div>
                            <button class="action-btn"><i class="fas fa-phone text-primary"></i></button>
                            <button class="action-btn"><i class="fas fa-envelope text-info"></i></button>
                        </div>
                        <div>
                            <button onclick="toggleFavorite(${i})" class="action-btn star me-2">
                                <i class="fas fa-star ${starClass}"></i>
                            </button>
                            <button onclick="toggleEmergency(${i})" class="action-btn heart me-2">
                                <i class="fas fa-heart ${heartClass}"></i>
                            </button>
                            <button onclick="setUpdateInfo(${i})" class="action-btn edit me-2">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button onclick="deleteContact(${i})" class="action-btn delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div> 
                    </div>
                </div> 
            </div>`;
        }
    }

    document.getElementById('rowData').innerHTML = cartona;
}



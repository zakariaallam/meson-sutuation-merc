let users = []
let userID =1
const userForm = document.forms['userForm']

userForm.addEventListener('submit',(e)=>{
    e.preventDefault()
   let object = {
    id : userID,
    name : userForm.name.value,
    email : userForm.email.value,
    age : userForm.age.value

   }

   users.push(object)
   userID++
   afficheUser()
})

function afficheUser(){
    document.getElementById('tableContainer').classList.remove('d-none')
    const userTableBody = document.getElementById('userTableBody')
    if(users.length>0){
        userTableBody.innerHTML = ''
        users.forEach(user => {

            let informationUser = `<tr claas ='CardUser' id="${user.id}">
                            <td>
                                <span class="user-name" data-bs-toggle="modal" data-bs-target="#userDetailModal">
                                    ${user.name}
                                </span>
                            </td>
                            <td>${user.email}</td>
                            <td>${user.age}</td>
                            <td>
                                <button  class="btn btn-sm btn-danger w-100 suprimier">Supprimer</button>
                            </td>
                        </tr>`

    userTableBody.innerHTML += informationUser
        })

    }
}
function ListnerEdit(){
document.querySelectorAll('.CardUser').forEach(card =>{
     console.log(card)
    card.addEventListener('click',()=>{
        let UserIndix = users.findIndex(indix => indix.id == card.id )
        EditUser(UserIndix)
    })
})
}


function EditUser(indix){

   userForm.name.value = users.name
   userForm.age.value = users.age
   userForm.id.value = users.id
   userForm.email.value = users.email
}

function suprimier(){
document.querySelectorAll('.suprimier').forEach(btn =>{
    btn.addEventListener('click',()=>{

        let parentBtn = btn.parentElement
        parentBtn.remove()
        let UserIndix = users.findIndex(indix => indix.id == card.id )
        
    })
})
}
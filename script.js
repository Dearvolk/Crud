let users =[]
// get form & tbody
const form =document.getElementById("userForm")
const tableBody =document.getElementById("tableBody")
const editIndexInput =document.getElementById("editIndex")

if(sessionStorage.getItem("users")){
    users= JSON.parse(sessionStorage.getItem("users"))
    console.log(users);
    displayUsers()
    
}

// add entry to users -CREATE
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    // fet name &email
    const name =document.getElementById("name").value
     const email =document.getElementById("email").value
     if(editIndexInput.value==""){
       users.push({name,email})
     }else{
        users[editIndexInput.value]={name,email}
        editIndexInput.value = ""
     }
    //  add name and email
    
    form.reset()
    console.log(users);
    sessionStorage.setItem("users",JSON.stringify(users))
    displayUsers()
})
// users should listed in table -READ
function displayUsers (){
    tableBody.innerHTML =""
    users.forEach((users,index)=>{
        tableBody.innerHTML += `
        <tr>
        <td>${index+1}</td>
        <td>${users.name}</td>
        <td>${users.email}</td>
        <td>
            <div class="d-flex">
            <button onclick="editusers(${index})" class="btn btn-warning">Edit</button>
            <button onclick="deleteUsers(${index})"  class="btn btn-danger ms-3">Delete</button>
            </div>
        </td>
    </tr>
    `
    })
}
// edit users
const editusers =(index)=>{
    document.getElementById("name").value = users[index].name
    document.getElementById("email").value = users[index].email
    editIndexInput.value=index
}
// delete users
const deleteUsers =(index)=>{
    if(confirm("are you sure, want to delete data")){
        users.splice(index,1)
        //update user to session
        sessionStorage.setItem("users",JSON.stringify(users))
        displayUsers()
    }
}
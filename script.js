const SubmitBtn = document.querySelector("#submit"),
    firstname = document.querySelector("#firstname"),
    lastname = document.querySelector("#lastname"),
    rollInput = document.querySelector("#rollno"),
    date = document.querySelector("#date"),
    email = document.querySelector("#email");

    SubmitBtn.addEventListener('click', () => {
        const fname = firstname.value;
        const flast = lastname.value;
        const rollno = rollInput.value;
        const dateValue = date.value;
        const emailValue = email.value;
    
        if (!fname || !flast || !rollno || !dateValue || !emailValue) {
            alert("Ma'lumotni to'liq kiriting🙏🏻");
            return;
        }
    
        clear()
        addItem(fname, flast, rollno, dateValue, emailValue);
    })



function addItem(first, last, roll, date, email) {
    const container = document.querySelector('#listContainer');
    const row = document.createElement("div");
    row.classList.add("item__row");
    row.innerHTML = `
            <div>${first}</div>
            <div>${last}</div>
            <div>${roll}</div>
            <div>${date}</div>
            <div>${email}</div>
            </div>
        <button class="edit">edit</button>
        <button class="delete">delete</button>
        </div>
    `
    container.append(row)
    row.querySelector('.delete').addEventListener('click', ()=>{
        row.remove()
    })
}

function clear(){
    document.getElementById("firstname").value = "";
    document.getElementById("lastname").value = "";
    document.getElementById("rollno").value = "";
    document.getElementById("date").value = "";
    document.getElementById("email").value = "";
}
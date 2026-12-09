const cl = console.log;

const gameForm = document.getElementById('gameForm');
const gameInput = document.getElementById('gameInput');
const gameList = document.getElementById('gameList');
const addgameBtn = document.getElementById('addgameBtn');
const updategameBtn = document.getElementById('updategameBtn');


let gamesArr = [];


if (localStorage.getItem("gamesArr")) {
    gamesArr = JSON.parse(localStorage.getItem("gamesArr"));
}

function saveToLocalStorage() {
    localStorage.setItem("gamesArr", JSON.stringify(gamesArr));
}


function oncreategameList(arr) {

    let result = ``;

    arr.forEach(ele => {

        result += `
            <li class="list-group-item d-flex justify-content-between align-items-center" id="${ele.id}">

                <strong>${ele.gameItem}</strong>

                <div>
                    <i onclick="editGame(this)"
                    class="fa-solid fa-2x fa-pen-to-square text-primary"
                    role="button"></i>

                    <i onclick="deleteGame(this)"
                    class="fa-solid fa-2x fa-trash text-danger"
                    role="button"></i>
                </div>

            </li>`;
    });

    gameList.innerHTML = result;
}

oncreategameList(gamesArr);


function ongameAdd(ele) {

    ele.preventDefault();

    let gameObj = {
        gameItem: gameInput.value,
        id: Date.now().toString()
    };

    gamesArr.push(gameObj);
    saveToLocalStorage();
    oncreategameList(gamesArr);

    Swal.fire({
        position: "top",
        icon: "success",
        title: "Your work has been saved",
        showConfirmButton: false,
        timer: 1500
      });

    gameForm.reset();
}

function editGame(ele) {

    editId = ele.closest('li').id;

    let editObj = gamesArr.find(game => {
        return game.id === editId;
    });

    gameInput.value = editObj.gameItem;

    addgameBtn.classList.add('d-none');
    updategameBtn.classList.remove('d-none');

    Swal.fire({
        title: "<strong>EDIT</strong>",
        icon: "info",
        html: `
          Do You really want to edit it ??
        `,
        showCloseButton: true,
        focusConfirm: false,
        confirmButtonText: `
          👍 Yes!
        `
      });
}

function onupdateGame() {

    let updateObj = {
        gameItem: gameInput.value,
        id: editId
    };

    let getIndex = gamesArr.findIndex(game => {
        return game.id === editId;
    });

    gamesArr[getIndex] = updateObj;

    saveToLocalStorage();
    oncreategameList(gamesArr);
    
    Swal.fire({
        position: "top",
        icon: "success",
        title: "Game Updated Successfully!",
        showConfirmButton: false,
        timer: 1500
      });

    gameForm.reset();

    editId = null;

    addgameBtn.classList.remove('d-none');
    updategameBtn.classList.add('d-none');
}

function deleteGame(ele) {

    let deleteId = ele.closest('li').id;

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            let getIndex = gamesArr.findIndex(game => {
                return game.id === deleteId;
            });

            gamesArr.splice(getIndex, 1);
            saveToLocalStorage();
            oncreategameList(gamesArr);

            Swal.fire({
                title: "Deleted!",
                text: "Your game has been deleted.",
                icon: "success"
            });
        }
    });
}



gameForm.addEventListener('submit', ongameAdd);
updategameBtn.addEventListener('click', onupdateGame);

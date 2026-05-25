const buttons = document.querySelectorAll(".tab-btn");
const tabs = document.querySelectorAll(".tab-content");

buttons.forEach((button)=>{

  button.addEventListener("click", ()=>{

    tabs.forEach((tab)=>{
      tab.classList.remove("active");
    });

    const tabId = button.dataset.tab;

    document.getElementById(tabId).classList.add("active");

  });

});




function updateClock(){

  const now = new Date();

  document.getElementById("clock").innerText =
    now.toLocaleTimeString();

}

setInterval(updateClock,1000);



const quotes = [

  "Creativity takes courage.",
  "Code + Design = Magic",
  "Small progress is still progress.",
  "Dream big and start small."

];

function showQuote(){

  const random =
    Math.floor(Math.random()*quotes.length);

  document.getElementById("quote").innerText =
    quotes[random];

}

showQuote();




const noteInput =
document.getElementById("noteInput");

const addNoteBtn =
document.getElementById("addNoteBtn");

const notesList =
document.getElementById("notesList");

let notes =
JSON.parse(localStorage.getItem("notes")) || [];

function displayNotes(){

  notesList.innerHTML="";

  notes.forEach((note,index)=>{

    const li=document.createElement("li");

    li.innerHTML=`
      ${note}
      <button onclick="deleteNote(${index})">
      Delete
      </button>
    `;

    notesList.appendChild(li);

  });

}

displayNotes();

addNoteBtn.addEventListener("click", ()=>{

  const note = noteInput.value;

  if(note===""){
    alert("Enter note");
    return;
  }

  notes.push(note);

  localStorage.setItem(
    "notes",
    JSON.stringify(notes)
  );

  displayNotes();

  noteInput.value="";

});

function deleteNote(index){

  notes.splice(index,1);

  localStorage.setItem(
    "notes",
    JSON.stringify(notes)
  );

  displayNotes();

}




const taskInput =
document.getElementById("taskInput");

const addTaskBtn =
document.getElementById("addTaskBtn");

const taskList =
document.getElementById("taskList");

let tasks=[];

addTaskBtn.addEventListener("click", ()=>{

  const task=taskInput.value;

  if(task===""){
    alert("Enter task");
    return;
  }

  tasks.push(task);

  showTasks();

  taskInput.value="";

});

function showTasks(){

  taskList.innerHTML="";

  tasks.map((task,index)=>{

    const li=document.createElement("li");

    li.innerHTML=`
      ${task}
      <button onclick="removeTask(${index})">
      Done
      </button>
    `;

    taskList.appendChild(li);

  });

}

function removeTask(index){

  tasks = tasks.filter((task,i)=> i!==index);

  showTasks();

}




const artworks = [

  {
    name:"Mona Lisa",
    image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5"
  },

  {
    name:"Modern Art",
    image:"https://images.unsplash.com/photo-1578301978693-85fa9c0320b9"
  },

  {
    name:"Creative Painting",
    image:"https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b"
  }

];

const galleryContainer =
document.getElementById("galleryContainer");

artworks.forEach((art)=>{

  const card=document.createElement("div");

  card.classList.add("art-card");

  card.innerHTML=`

    <img src="${art.image}">

    <h3>${art.name}</h3>

  `;

  galleryContainer.appendChild(card);

});




const contactForm =
document.getElementById("contactForm");

contactForm.addEventListener("submit",
async(e)=>{

  e.preventDefault();

  const name =
  document.getElementById("name").value;

  const email =
  document.getElementById("email").value;

  if(name==="" || email===""){

    document.getElementById("formMessage")
    .innerText="Please fill all fields";

    return;

  }

  await fakeRequest();

  document.getElementById("formMessage")
  .innerText=
  `Thank you ${name} ✨`;

});

function fakeRequest(){

  return new Promise((resolve)=>{

    setTimeout(()=>{

      resolve();

    },1000);

  });

}




const topBtn =
document.getElementById("topBtn");

topBtn.addEventListener("click", ()=>{

  window.scrollTo({

    top:0,
    behavior:"smooth"

  });

});

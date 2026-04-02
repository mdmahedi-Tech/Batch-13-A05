        // loadingspinner
const loadingspinner=document.getElementById('loading-spinner')
document.addEventListener("DOMContentLoaded", () => {

loadAllCards();

document.getElementById("btn-all").classList.add("active");

});


// filter card
let allIssues = [];
function filterCards(status){
    if(status === "all"){
        displayAllCards(allIssues);
    } 
    else {
        const filtered = allIssues.filter(issue => issue.status === status);
        displayAllCards(filtered);
    }
}


document.getElementById("btn-all").addEventListener("click", () => {
    filterCards("all");
});

document.getElementById("btn-open").addEventListener("click", () => {
    filterCards("open");
});

document.getElementById("btn-closed").addEventListener("click", () => {
    filterCards("closed");
});

// buttons claslist add

const inactivebuttons=document.querySelectorAll('.buttons');

inactivebuttons.forEach(button=>{
    button.addEventListener('click',()=>{
        inactivebuttons.forEach(btn=>btn.classList.remove('active'));
         button.classList.add('active');
          })
          }

)
//  add loading spinner
function addingspinner(){
     loadingspinner.classList.remove('hidden')
}
// remove loading spineer
function removespinner(){
loadingspinner.classList.add('hidden')
}
            
// load all card from api
loadAllCards=()=>{
    addingspinner()
    const url="https://phi-lab-server.vercel.app/api/v1/lab/issues";
    fetch(url)
    .then((res)=>res.json())

   
    .then(data=>{
        allIssues=data.data;
        displayAllCards(allIssues)
        updateTotalCount(data.data);
         removespinner()
    });
    
}
//details show of card
cardDetails=(id)=>{
const url=`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
fetch(url)
.then((res)=>res.json())
.then((details)=>cardDetailsDisplay(details.data));
}
//display all cards
cardDetailsDisplay=(detail)=>{
    console.log(detail)
    const detailscard=document.getElementById('details-container');
    detailscard.innerHTML=""

     const labels=detail.labels.map(label=>
            
            
            `<span class="text-blue-100 bg-yellow-700 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                ${label}
            </span>
       
            `
        ).join('');
       
    detailscard.innerHTML=`
    <div class="space-y-3 p-4 m-4 shadow-md w-full">
    <h1 class="text-xl font-bold">${detail.title}</h1>
      </div>
          

          <div>
        ${labels}
        </div>
        <br>
          <p class="priority">
           ${detail.description}
          </p>
           <br>
          <div class="flex justify-between items-center">
         <div> 
         <p>author</p>
          ${detail.author}
          </div>
         <div><p class="priority font-bold ${detail.priority === "high" ? "text-red-500" : detail.priority ==="medium" ?  "text-yellow-400" : "text-green-200"}">
           ${detail.priority}
          </p></div>
     </div>

    </div>
     
    `;

    document.getElementById('my_modal').showModal()
    console.log(detail)

}



displayAllCards=(datas)=>{
    
    const allcardscontainer=document.getElementById('all_cards_containers')
    allcardscontainer.innerHTML="";
    datas.forEach(data => {
        const labels=data.labels.map(label=>
            
            
            `<span class="text-blue-100 bg-yellow-700 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                ${label}
            </span>
       
            `
        ).join('');
        // create a div
    
        const divs=document.createElement('div');
        divs.classList=`border-t-6 ${data.status === "open" ? "border-green-500" : "border-red-400"}`

        divs.innerHTML=`
        
     
    <div onclick="cardDetails(${data.id})" class="space-y-3 p-4 m-4 shadow-md w-full">
        <div class="flex justify-between items-center">
           <div>
            
           </div>
          <p class="priority font-bold ${
         data.priority === "high" 
        ? "text-red-500" 
        : data.priority === "medium" 
        ? "text-yellow-400" 
        : "text-blue-200"
           }">
           ${data.priority}
          </p>
        </div>
         <!-- <p class="status">: "open",</p> -->
        
        <h1 class="title text-xl font-bold"> "${data.title}"</h1> 
        <p class="description text-slate-500"> "${data.description}"</p>
        <!-- lebel -->
        <div>
        ${labels}
        </div>
        <button>clik here</button>
        <p class="author text-slate-500">: "${data.author}"</p>
        <p class="updatedAt text-slate-500">:  "${data.updatedAt}"</p>
        </div>
       
        
        
        `
        allcardscontainer.appendChild(divs);
    });
//     
}
// searching part
document.getElementById('search-btn').addEventListener('click',()=>{
    const inputsearch=document.getElementById('input');
    const inputvalue=inputsearch.value.trim();
    
    const url=`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${inputvalue}`
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>{
        const alltitle=data.data;
        const filterdtitle=alltitle.filter((filterd)=>{
        return filterd.title.toLowerCase().includes(inputvalue.toLowerCase());
        })
        displayAllCards(filterdtitle)
    })
    
})

// count update

// function updateTotalCount(data){
//   document.getElementById("totalcards").innerText = data.length;
// }


  


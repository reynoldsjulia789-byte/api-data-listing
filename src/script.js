console.log('Start');

// Scripting

// Data source
const url = "https://botw-compendium.herokuapp.com/api/v3/compendium/category/monsters";

// Get data
fetch(url)
  .then( response  => response.json())
  .then( data  => {
    
    // check-check: is the data good?
    console.log(data);
    console.log(data.data[0].name);
    console.log(data.data[0].image);

    // get container for data
    const dataContainer = document.querySelector(".dataContainer");

    // loop through data
    data.data.forEach(monster => 
    {
      
      // template
      const template = 
      `
      <div class="bg-linear-to-b from-slate-100/10 to-slate-500/5 rounded-lg m-5 w-100% flex flex-col gap-2 p-4 hover:border-2 hover:border-white/50">
        <img class="w-100% rounded-lg" src="${monster.image}" alt="${monster.name}">
        <div class="p-4 flex flex-col gap-5">
          <p class="text-white/70 text-lg font-bold uppercase text-center">${monster.name}</p>
          <p class="text-white/50 text-xs text-center text-balance">${monster.description}
        </div>
      </div>
      `;

      // insert EACH `student` record into container
      dataContainer.insertAdjacentHTML("afterbegin", template);
    });
  });
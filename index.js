
function validateForm(){
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

if(name=="" || email==""){
alert("Please fill all required fields!");
return false;
}
alert("Form submitted successfully!");
return true;
}

function filterGuide(category){
let guides=document.querySelectorAll('.guide');
guides.forEach(g=>{
if(category=="all"){
g.style.display="block";
}else{
g.style.display=g.classList.contains(category)?"block":"none";
}
});
}


// Crop → Season mapping
const data = {
    rice: {
        seasons: ["Monsoon", "Winter"],
        methods: ["Traditional", "Organic"]
    },
    wheat: {
        seasons: ["Winter"],
        methods: ["Modern", "Organic"]
    },
    vegetables: {
        seasons: ["Summer", "Winter"],
        methods: ["Hydroponic", "Organic"]
    }
};

// Crop select change
function updateSeason(){
    let crop = document.getElementById("cropSelect").value;
    let seasonSelect = document.getElementById("seasonSelect");
    let methodSelect = document.getElementById("methodSelect");

    seasonSelect.innerHTML = '<option value="">Select Season</option>';
    methodSelect.innerHTML = '<option value="">Select Method</option>';

    if(data[crop]){
        data[crop].seasons.forEach(season=>{
            seasonSelect.innerHTML += `<option value="${season}">${season}</option>`;
        });
    }
}

// Season change → update method
function updateMethod(){
    let crop = document.getElementById("cropSelect").value;
    let methodSelect = document.getElementById("methodSelect");

    methodSelect.innerHTML = '<option value="">Select Method</option>';

    if(data[crop]){
        data[crop].methods.forEach(method=>{
            methodSelect.innerHTML += `<option value="${method}">${method}</option>`;
        });
    }
}

// Final guide show
function showGuide(){
    let crop = document.getElementById("cropSelect").value;
    let season = document.getElementById("seasonSelect").value;
    let method = document.getElementById("methodSelect").value;

    if(crop && season && method){
        document.getElementById("guideBox").style.display = "block";
        document.getElementById("guideBox").innerHTML = `
            <h5>📘 Farming Guide</h5>
            <p><b>Crop:</b> ${crop}</p>
            <p><b>Season:</b> ${season}</p>
            <p><b>Method:</b> ${method}</p>
            <hr>
            <p>✔ Step 1: Land preparation<br>
               ✔ Step 2: Seed selection<br>
               ✔ Step 3: Proper irrigation<br>
               ✔ Step 4: Pest control<br>
               ✔ Step 5: Harvesting & storage</p>
        `;
    }
}
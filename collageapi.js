let url = "http://universities.hipolabs.com/search?name=";

let btn = document.querySelector("button");

btn.addEventListener("click", async()=>{
let country = document.querySelector("#input-value").value;
// console.log(country);
let collages = await getCollage(country);
// console.log(collages);
showclglist(collages)
document.querySelector("#input-value").value = "";

})
function showclglist(collages){
    let list = document.querySelector("#list");
    list.innerText="";
    for(clg of collages){
        // console.log(clg.name);
        li = document.createElement("li");
        li.innerText = clg.name;
        list.appendChild(li);
    }
}
async function getCollage(country){
    try{
    let result = await axios.get(url+country);
    return result.data
    }catch(err){
        console.log("errr",err);
        return [];
    }
}


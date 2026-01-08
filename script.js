const api_key="e4ed9f7d";

const input=document.getElementById("movieName");
const button=document.getElementById("fetchbtn");

const poster=document.getElementById("poster");

const info=document.getElementById("info");

const errorEl=document.getElementById("error");

const showError=(msg)=>{
    errorEl.textContent=msg;
}

const clearUI=()=>{
    showError("");
    poster.style.display="none";
    info.innerHTML="";

}

async function fetchMovie(){
    clearUI();

    const name=input.value.trim();
    if(!name){
        showError("Please enter a movie name");
        return;
    }
    const url=`http://www.omdbapi.com/?apikey=${api_key}&t=${encodeURIComponent(name)}&plot=short`;

    try{
        const res= await fetch(url,{cache:"no-store"});
        const text=await res.text();
    

    let data;

    try{
        data=JSON.parse(text);
    }
    catch{
        throw new Error("Bad response from server");
    }

    if(!res.ok || data.response==="false"){
        throw new Error(data.Error || `HTTP ${res.status}`);
    }

    if(data.Poster && data.Poster !=="N/A"){
        poster.src=data.Poster;
        poster.style.display="block";
    }

    info.innerHTML=
    `<strong>${data.Title || "-"}</strong>(${data.Year || "-"})<br>
    IMDb: ${data.imdbRating || "-"}<br>
    Genre:${data.Genre || "-"}<br>
    Language:${data.Language || "-"}<br>
    Plot:${data.Plot || "-"}
    `

    
}
catch(err){
    showError(err.message || "Something went wrong");
    console.log(err);
}

}

button.addEventListener("click",fetchMovie);
input.addEventListener("keydown",(e)=>e.key === "Enter" && fetchMovie())


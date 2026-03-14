let resultsData=[]

let dorkDatabase={}

async function loadDorks(){

let response=await fetch("dorks.json")

dorkDatabase=await response.json()

}

function generateDorks(domain, category){

let dorks=[]

let filetypes=["pdf","xls","doc","ppt","txt","sql","bak","env","log","xml"]

let adminPaths=["admin","administrator","dashboard","cpanel","backend"]

let loginPages=["login","signin","auth","user/login"]

if(category==="all" || category==="files"){

for(let f of filetypes){
dorks.push(`site:${domain} filetype:${f}`)
}

}

if(category==="all" || category==="admin"){

for(let a of adminPaths){
dorks.push(`site:${domain} inurl:${a}`)
}

}

if(category==="all" || category==="login"){

for(let l of loginPages){
dorks.push(`site:${domain} intitle:${l}`)
}

}

if(category==="all"){

for(let i=0;i<50;i++){

dorks.push(`site:${domain} "password"`)
dorks.push(`site:${domain} "confidential"`)
dorks.push(`site:${domain} "private"`)
dorks.push(`site:${domain} ext:sql`)
dorks.push(`site:${domain} ext:env`)

}

}

for(let categoryName in dorkDatabase){

let categoryDorks=dorkDatabase[categoryName]

for(let d of categoryDorks.slice(0,500)){

dorks.push(d.replace("{domain}",domain))

}

}

return dorks

}




async function startScan(){

let domain=document.getElementById("targetDomain").value.trim()

if(domain===""){
alert("Please enter a domain")
return
}

let category=document.getElementById("category").value

let dorks=generateDorks(domain, category)

let table=document.getElementById("results")

table.innerHTML=""

resultsData=[]

let progress=document.getElementById("scanProgress")

progress.style.width="0%"
progress.innerText="0%"

for(let i=0;i<dorks.length;i++){

await sleep(30)

let query=dorks[i]

let googleLink="https://www.google.com/search?q="+encodeURIComponent(query)

let row=`

<tr>

<td>${query}</td>

<td>
<a href="${googleLink}" target="_blank">
Open Search
</a>
</td>

</tr>

`

table.innerHTML+=row

resultsData.push(query)

let percent=Math.floor((i/dorks.length)*100)

progress.style.width=percent+"%"

progress.innerText=percent+"%"

}

progress.style.width="100%"
progress.innerText="Scan Complete"

}



function sleep(ms){

return new Promise(resolve=>setTimeout(resolve,ms))

}



function exportCSV(){

let csv="Dork Query\n"

for(let r of resultsData){

csv+=r+"\n"

}

let blob=new Blob([csv],{type:"text/csv"})

let link=document.createElement("a")

link.href=URL.createObjectURL(blob)

link.download="dork_results.csv"

link.click()

}


loadDorks()
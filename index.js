const userName =document.getElementsByTagName('h2');
const emails=document.getElementsByClassName('email');
const city=document.getElementsByClassName('cityName');

async function getData(){
    let data;
    try{
    const response=await fetch('https://fakestoreapi.com/users?authuser=2');
    data= await response.json();
    console.log(data)

    }
    catch(error)
    {
        console.log(error)
    }
    
    for(let i=0;i<data.length;i++)
    {
        
         userName[i].innerHTML = ` ${data[i].name.firstname} ${data[i].name.lastname}`;   
         emails[i].innerHTML =`Email: ${data[i].email}`;
         city[i].innerHTML =`City: ${data[i].address.city}`;
    }
}
getData()
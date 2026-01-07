 const form =document.getElementById("form");
 const addBtn =document.getElementById("addBtn");
 const bookContainer =document.querySelector("div#bookContainer");
 const bookIist =[];
 addBtn.addEventListener("click",(event)=>{
  event.preventDefault();
   
 const bookName =document.getElementById("name").value;
 const bookImage = document.getElementById("image").value;
 const  bookDescription = document.getElementById("description").value;
 const bookInfo ={
  name:bookName,
  image:bookImage,
  desc:bookDescription
 }
 bookIist.push(bookInfo);
//  bookName ="";
//  bookImage="";
//  bookDescription="";
 form.classList.remove("flex");
        form.classList.add("hidden");

   Bookean.forEach(book=>{ 
   const div = document.createElement("div");
   div.classList.add("w-11/12 mx-auto p-4 border");
   const h1 =document.createElement("h1");
   h1.textContent =book.Name;
   h1.classList.add("txet-3xl font-bold txet-center");
  //  div.appendChild(h1);
   const p = document.createElement("p");
   p.textContent =book.desc;
   p.classList.add("txet-base txet-justify");
   div.appendChild(p);
  const textContent = document.createElement("div");
  div.appendChild(textContent);
  textContent.append(h1,p);
   const image =document.createElement("img");
   image.setAttribute("src",book.image);
   image.classList.add("w-full h-52 rounded-md")
   div.appendChild(image);
   bookContainer.appendChild(div);
   bookContainer.classList("w-full grid grid-cols-2 gap-4")
  })
 })

  const btn = document.getElementById("btn");
  btn.addEventListener("click",()=>{
    if(form.classList.contains("hidden")){
        form.classList.remove("hidden");
        form.classList.add("flex");
    }
    else{
         form.classList.remove("flex");
        form.classList.add("hidden");
    }
  })

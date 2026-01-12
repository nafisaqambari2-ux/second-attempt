 const form =document.getElementById("form");
 const btn = document.getElementById("btn");
 const addBtn =document.getElementById("addBtn");
 const bookContainer =document.querySelector("div#bookContainer");
 const bookList =[];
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
 bookList.push(bookInfo);
 form.classList.remove("flex");
        form.classList.add("hidden");
   
  bookContainer.innerHTML="";
   Bookean.forEach(book=>{ 
  //  renderBook(book);
    const div =document.createElement("div");
  // div.classList.add(
    div.classList.add("border")
    div.classList.add("border-2")
    div.classList.add("90%")
    div.classList.add("mt-10")
    div.classList.add("shadow-2xl")
    div.classList.add("shadow-pink-200")
    div.classList.add("350px")
    div.classList.add("p-4")
    div.classList.add("overflow-y-hidden")
    div.classList.add("grid")
    div.classList.add("rounded-md")
    div.classList.add("grid-clos-2")
    div.classList.add("gap-3")
  
  const h1 =document.createElement("h1");
  h1.textContent =book.name;
  h1.classList.add("txet-base")
  h1.classList.add("txet-justify")
  h1.classList.add("mx-20")

  const p = document.createElement("p")
  p.textContent = book.desc;
  p.classList.add("txet-base");
  p.classList.add("txet-justify");
  p.classList.add("mx-20");
   
  const textContent = document.createElement("div");
  textContent.append();

  const image = document. createElement("img");
  image.src = book.image;
  image.style.height="140px";
  image.style.width ="100%";
  image.style.borderRadius ="12px";
  
  div.append(textContent, image);
    bookContainer.appendChild(div);

    })
 })

//    const div = document.createElement("div");
//    div.classList.add("w-full");
//    div.classList.add("grid");
//    div.classList.add("p-4");
//    div.classList.add("border");
//    div.classList.add("grid-cols-2");
//    div.classList.add("p-4")
//    const h1 =document.createElement("h1");
//    h1.textContent = book.Name;
//    h1.classList.add( "txet-3x1");
//    h1.classList.add("txet-center");
//    h1.classList.add("font.bold");
   
//    const p = document.createElement("p");
//    p.textContent =book.desc;
//    p.classList.add("txet-base");
//    p.classList.add("txet-justify");
 
//    const textContent= document.createElement("div")
//    div.appendChild(textContent);
//    textContent.append(h1,p);
//    const image =document.createElement("img");
//    image.setAttribute("src",book.image);
//    image.style.height ="140px";
//    image.style.width ="100%";
//    image.style.borderRadius ="12px";
//    div.appendChild(image);
//    bookContainer.appendChild(div);
//   })
//  })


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

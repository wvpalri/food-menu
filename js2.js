let menuList = document.querySelector('#menuList')
let itemsCount = document.querySelector('#temsCount')
let summa = document.querySelector('#summa')
let orderList = document.querySelector(' #orderList')

function creatMenu(pro) { // back end - данныйдын версткасы 
    return `
<div class="foodCard" onclick="clickFood(event)" data-pro='${JSON.stringify(pro)}'>
       <img src=" ${pro.img}" class="foodImg">
<div>
         <div> ${pro.title}</div>
         <div> ${pro.price} som </div>
     </div>
</div>
`
}

function renderMenu(menu) { 
    let items = []
    menu.map((el) => {
        items.push(creatMenu(el))
    })
    menuList.innerHTML = items.join('')
}
renderMenu(menuFood)


//creatLIst 
//render 

function clickFood(event){
    let card =JSON.parse( event.currentTarget.dataset.pro)
    // food2.push=({...card,count:1})
    let index = food2.findIndex((el) => el.id === card.id)

    if(index == - 1){
       food2.push({...card,count:1})
    }
    else{
        food2[index].count ++
        food2[index].price+=card.price
    }
    // console.log(food2);
    renderList(food2)

}

function createList( men ){
return`
<li> 
<div> ${men.title} </div>
<div> ${men.price} </div> 
</li>
`
}
 
function renderList( list ){
let menu = []
list.map( (el) => {
    menu.push(createList(el))
})
orderList.innerHTML = menu.join('')
}




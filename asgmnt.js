//let form = document.querySelector('.form')
let userInput = document.querySelector('#userInput')
let ol = document.querySelector('#list')
let btn = document.querySelector('#btn')
let msg = document.querySelector('#msg')
let resetBtn = document.querySelector('#reset')




function add() {
  
  if (userInput.value.trim() ==='') {
    msg.innerText='invalid data'
    return
  }
  
  msg.innerText=''
  
  let li = document.createElement('li')
  let span = document.createElement('span')
  span.innerText = userInput.value
  
  
  let edit = document.createElement('button')
  edit.innerText = 'Edit'
  
  edit.addEventListener('click',function() {
  let newTask = prompt('What to change:')
  span.innerText = newTask.trim()
  
})

let delbtn = document.createElement('button')
let delbtntxt = document.createTextNode('Remove')
delbtn.appendChild(delbtntxt)
li.appendChild(delbtn)
ol.appendChild(li)
delbtn.addEventListener('click', function() {
  ol.innerHTML = ''
})

  li.appendChild(span)
  li.appendChild(document.createTextNode(''))
  li.appendChild(edit)
  ol.appendChild(li)
  userInput.value =''
  
}
btn.addEventListener('click',add)


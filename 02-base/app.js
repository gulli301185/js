const inp = document.getElementById("inp");
const btn = document.getElementById("submit");
const lists = document.getElementById("lists");
const list = document.getElementById("list");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");


let notes=[]
btn.onclick=function(){
  if(inp.value.length==0){
return
  }

  const newNote={
    title:inp.value,
    completed:false
  }

  notes.push(newNote)
  render()
  inp.value=""

}

function render(){
  lists.innerHTML=""
  for(let i =0 ; i<notes.length; i++){
lists.insertAdjacentHTML("beforeend", getItem(notes[i],i))
  }
}


function getItem(note,i){
  return`
  <li style='text-decoration:${note.completed ? "line-through" : "none"}'>${note.title} 
  <span data-type="toggle" data-index=${i}>+</span>
  <span data-type="remove" data-index=${i}>-</span>
  </li>
  `
}

lists.onclick=function(event){
if(event.target.dataset.index){
  const index=parseInt(event.target.dataset.index)
  const type=event.target.dataset.type

  if(type==="toggle"){
    notes[index].completed=!notes[index].completed
  }else if(type==="remove"){
    notes.splice(index,1)
  }
  render()
}

}
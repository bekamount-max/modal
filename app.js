let open2 = document.querySelector('.open')

let div = document.querySelector('.div')

let btn = document.querySelector('#btn')


let overly1 = document.querySelector('.overly')


open2.addEventListener('click', ()=>{
    div.classList.remove('hidden')
})

btn.addEventListener('click', ()=>{
    div.classList.add('hidden')
})



document.addEventListener('keydown', (e)=>{
    if(e.key == 'Escape'){
        
        div.classList.add('green')

    }
})


document.addEventListener('keydown', (e)=>{
    if(e.key == 'Enter'){
        div.classList.remove('green')

    }
})



open2.addEventListener('click', ()=>{
    overly1.classList.remove('hidden')
})

btn.addEventListener('click', ()=>{
    overly1.classList.add('hidden')
})


document.addEventListener('keydown', (e)=>{
    if(e.key == 'Escape'){
        
        overly1.classList.add('hidden')
        div.classList.add('hidden')
    

    }
})

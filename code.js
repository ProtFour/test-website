count = 0

function clickMe(){
    count = count + 1
    console.log(count)
    display = "total clicks is <span id='span'>" + Math.floor(count) + "</span>"
    document.getElementById("clicks").innerHTML = display
    if(count > 9){
        checkp()
    }
    if(count == 42){
        meaningoflife()
    }
    else{
        document.getElementById("meaningoflife").innerHTML = ""
    }
}

function reset(){
    count = 0
    display = "total clicks is <span id='span'>" + Math.floor(count) + "</span>"
    document.getElementById("clicks").innerHTML = display
    document.getElementById("meaningoflife").innerHTML = ""
    document.getElementById("show").innerHTML = ""
}

function checkp(){
    document.getElementById("show").innerHTML = 'this text appears once you reach <span id="span">10</span> clicks'
}

function meaningoflife(){
    document.getElementById("meaningoflife").innerHTML = 'the meaning of life'
}
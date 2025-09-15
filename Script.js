
let puzzel_counter=0;
let total_puzzel=11;
let submit=document.getElementsByClassName("submit");
let reset=document.getElementsByClassName('reset');
let list_value_9_1_row=[];
let list_value_9_1_col=[];
let block_inputs_value_3_3=[];
let new_list_value_9_1_col=[];
let new_list_value_9_1_row=[];
let new_block_inputs_value_3_3=[];
let result=document.getElementById('result');


let puzzel0=[["5","3","","","7","","","",""],
["6","","","1","9","5","","",""],
["","9","8","","","","","6",""],
["8","","","","6","","","","3"],
["4","","","8","","3","","  ","1"],
["7","","","","2","","","","6"],
["","6","","","","","2","8",""],
["","","","4","1","9","","","5"],
["","","","","8","","","7","9"]];

let puzzel1=[["1","6","8","","","","9","","2"],
["","","","3","","1","","",""],
["","3","","6","2","","","",""],
["","","9","","","","1","","6"],
["","","1","","","","3","7",""],
["","4","3","5","","","","","9"],
["","","","8","","2","6","",""],
["","","","9","","5","","2","3"],
["2","","6","","3","","7","",""]];

let puzzel2=[["8","","","4","","6","","","7"],
["","","","","","","4","",""],
["","1","","","","","6","5",""],
["5","","9","","3","","7","8",""],
["","","","","7","","","",""],
["","4","8","","2","","1","","3"],
["","5","2","","","","","9",""],
["","","1","","","","","",""],
["3","","","9","","2","","","5"]];

let puzzel3=[["","","","8","","","","",""],
["4","","","","1","5","","3",""],
["","2","9","","4","","5","1","8"],
["","4","","","","","1","2",""],
["","","","6","","2","","",""],
["","3","2","","","","","9",""],
["6","9","3","","5","","8","7",""],
["","5","","4","8","","","","1"],
["","","","","","3","","",""]];

let puzzel4=[["1","","","5","","","","",""],
["","","","","","4","","",""],
["","","","","","","","",""],
["","1","6","","","","8","",""],
["4","","","2","","7","5","","6"],
["","","8","6","","9","4","3",""],
["","","3","","","","","",""],
["","","","9","4","","","2",""],
["5","6","","7","","","3","",""]];

let puzzel5=[["4","","","2","","","","3",""],
["5","","","","1","","7","",""],
["","","","7","9","","","",""],
["","","8","","","","1","",""],
["","","","","7","","3","5",""],
["","6","","9","","4","","","8"],
["9","","2","","3","1","","4",""],
["","","6","","4","","","",""],
["","","","","","","","",""]];

let puzzel6=[["","3","","","7","1","","",""],
["9","","","","4","","1","","3"],
["","8","5","","","","6","",""],
["7","","","","","","","",""],
["","","","8","","","","5",""],
["2","","","","","7","9","","1"],
["","9","7","","6","","3","",""],
["","","","","","","","",""],
["","6","","","3","","4","",""]];

let puzzel7=[["","6","","7","","","1","","2"],
["3","","","","","","","",""],
["","","9","6","5","","8","7",""],
["","","1","","6","9","","5","8"],
["","5","","","","","","1",""],
["","8","","4","","","","3","6"],
["8","1","4","9","","3","","2",""],
["","3","2","","","6","9","",""],
["","9","","5","","2","3","4",""]];

let puzzel8=[["1","","2","","7","5","4","","9"],
["3","5","","6","","","2","",""],
["7","","6","","2","","","","5"],
["9","","","4","","","7","","3"],
["2","7","","","","6","9","","8"],
["","","","7","","","6","",""],
["6","","","","","","","9",""],
["","","","","","4","1","3",""],
["5","","3","9","","","","",""]];

let puzzel9=[["7","4","","","3","","","1",""],
["","1","9","","6","8","5","","2"],
["","","","","","4","3","",""],
["","5","6","3","7","","","","1"],
["","","1","8","","","","9","5"],
["","9","","","2","","6","",""],
["1","","3","4","","7","2","",""],
["5","","","2","","","","","8"],
["","8","","","","1","4","7",""]];

let puzzel10=[["7","","","1","4","","2","6","5"],
["","","4","","6","","","8",""],
["6","3","","9","8","2","1","",""],
["","7","3","","","5","6","2",""],
["","","8","","3","","","",""],
["","","6","","","","7","9",""],
["3","","1","","","4","","7",""],
["4","6","","","7","","","",""],
["","","7","2","1","","","3",""]];

let puzzel11=[["5","3","4","6","7","8","9","1","2"],
["6","7","2","1","9","5","3","4","8"],
["1","9","8","3","4","2","5","6","7"],
["8","5","9","7","6","1","4","2","3"],
["4","2","6","8","5","3","7","9","1"],
["7","1","3","9","2","4","8","5","6"],
["9","6","1","5","3","7","2","8","4"],
["2","8","7","4","1","9","6","3","5"],
["3","4","5","2","8","6","1","7","9"]];


// Create a array of with elements of block (length 81)
let blocks=[];
for(let i=0;i<=8;i++){
    blocks[i] = []; 
    for(let j=0;j<=8;j++){
        blocks[i][j]=document.getElementsByClassName(`row${i}_${j}`);
    }
}

// Create a array of total puzzel( input tag)
let items=[];
for(let i=0;i<=8;i++){
    items[i]=[];
    for(let j=0;j<=8;j++){
        items[i][j]=document.getElementById(`item${i}_${j}`);
    }
}


//Set background of blocks
change_background();
function change_background(){
    for(let i=0;i<=8;i++){
        for(let j=0;j<=8;j++){
            if(i%2==0&&j%2==0){
                items[i][j].classList.add("change_background");
            }
            else if(i%2!=0 && j%2!=0){
                items[i][j].classList.add("change_background");
            }
            else{
                items[i][j].classList.add('another_change_background');
            }
        }
    }
}


// Reset Function work after click on reset button
function reset_function(){
    result.innerText="Please Submit The Puzzel!";
    for(let i=0;i<=8;i++){
        for(let j=0;j<=8;j++){
            items[i][j].removeAttribute('readonly','');
            items[i][j].classList.remove('readonly_background');
        }
    }
    for(let i=0;i<=8;i++){
        for(let j=0;j<=8;j++){
            let set=eval("puzzel"+puzzel_counter);
             items[i][j].value=set[i][j];
             if(items[i][j].value==1|| items[i][j].value==2|| items[i][j].value==3|| items[i][j].value==4|| items[i][j].value==5|| items[i][j].value==6|| items[i][j].value==7|| items[i][j].value==8|| items[i][j].value==9){
                items[i][j].setAttribute('readonly','');
                items[i][j].classList.add('readonly_background');
             }
        }
    }
    if(puzzel_counter==total_puzzel){
        puzzel_counter=0;
    }
    else{
        puzzel_counter++;
    }
}


// Submit Function work after click on submit button
function submit_function(){
    create_array_of_block_after_submit();
    create_array_of_row_col_after_submit();
    new_list_value_9_1_row= new_entry(list_value_9_1_row);
    new_list_value_9_1_col= new_entry(list_value_9_1_col);
    new_block_inputs_value_3_3= new_entry(block_inputs_value_3_3);
    check_sudoko();
}


// Create a array of input values and predeine values
function create_array_of_block_after_submit(){

    // initialize block after sumbit
    let block_inputs=[];
    for(i=0;i<=8;i++){
        block_inputs[i]=[];
        for(j=0;j<=8;j++){
            block_inputs[i][j]=document.getElementsByClassName(`block_input_${i}_${j}`);
        }
    }
    for(i=0;i<=8;i++){
        block_inputs_value_3_3[i]=[];
        for(j=0;j<=8;j++){
            bb=block_inputs[i][j];
            block_inputs_value_3_3[i][j]=bb[0].value;     
        }
    }
}


function create_array_of_row_col_after_submit(){
    // initialize row after submit
    for(i=0;i<=8;i++){
        list_value_9_1_row[i]=[];
        for(j=0;j<=8;j++){     
            list_value_9_1_row[i][j]=items[i][j].value;
        }
    }

    // initialize coloum after submit
    for(i=0;i<=8;i++){
        list_value_9_1_col[i]=[];
        for(j=0;j<=8;j++){
            list_value_9_1_col[i][j]=items[j][i].value;
        }
    }
}

// create a new sort row,coloum and block
function new_entry(arr){
    // console.log(list_value_9_1_col)
    let new_arr=[];
    for(i=0;i<=8;i++){
       new_arr[i]=arr[i].sort();
    }
    return(new_arr);
}

// Check the row, coloum and block for the puzzel are currect or wrong and show result
function check_sudoko(){
    let row_compair=compair_with1_to_9(new_list_value_9_1_row);
    let col_compair=compair_with1_to_9(new_list_value_9_1_col);
    let block_compair=compair_with1_to_9(new_block_inputs_value_3_3);
    
    if(row_compair&&col_compair&&block_compair){
        result.innerText="Wow You Won!";
        console.log("Wow You won!");
    }
    else{
        result.innerText="Oops You Garland!";
        console.log("Oops You Garland!");
    }
}

// check array hold a 1 to 9 value or not
function compair_with1_to_9(arr){
    const check_array=[1,2,3,4,5,6,7,8,9];
   for(i=0;i<=8;i++){
        for(j=0;j<=8;j++){
            if(arr[i][j]!=check_array[j]){
                return false;
            }
        }
    }
    return true;
}

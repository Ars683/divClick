//alert('hello');
//console.log('arsen makvecyan')


//var a = 2;
//console.log(a);


//var a  = 3;

//let a = 10;
//console.log(a);
//a = 11
//console.log(a);

// const a = 1;
// a = 2;
// console.log(a);

// let a = 10;
// let b = 3;

// console.log(a + b)
// console.log(a - b)
// console.log(a * b)
// console.log(a / b)
// console.log(a % b)

// let a1 = 2;
// let a_a = 2;
// let $ = 10;
// let myName = 10;
// letMyName = 10;

// Number -> tiv
// String ->tox

// let a = 1;
// var b = 2;
// const c = 3;


// alert(a);
// alert(b);
// alert(c);


// let a = 10;
// var b = 11;
// const c = 12;

// let a = 1;
// let b = 2;
// let c = a;
// alert(c);

// let a = 10;
// let b =2;
// let c = a - b;
// alert(c);

// let a = 8;
// let b = 3;
// let c = a + b;
// let d = 7;
// let result = c - d;
// alert(result)


// alert(2**2);
// alert(4**4);
// alert(2**10);

// let name = AudioBufferSourceNode;
// let surName = makvecyan;

// alert(name + ' ' + surName);
// alert(name.lenght);
// alert(surName)

// let str = !!!;
// alert(srt);


// let text = 'java';
// let text1 = 'script';

// alert(text + text1);

// let a = 'Hello';
// let b = 'word';
// alert(a + ' +b');

// console.log(a.leaght);
// console.log(b.leaght);

// let a = 9;
// let b  = 10;

// console.log(a > b);
// console.log(true+1);
// console.log(false+1);

// console.log('A' > 'a');
// console.log('a' < 'z');

let divClick = document.getElementById('divClick');
let count = 0;

divClick.onclick = function(){
    count++;

    if(count%2){
        divClick.style.backgroundColor = 'blue';
        divClick.style.border = '1px solid green';


        
    }else if(count == 2){
        divClick.style.backgroundColor = 'orange';
        divClick.style.border = 'none';
    }else{
        divClick.style.opacity = '0';
    }

}


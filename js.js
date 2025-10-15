/*let msg="      my name is Aalaa Hassan       "
for (i=0;i<msg.length ;i++){
    console.log(msg[i]);
}
console.log(msg.trim());
let fname="aalaa"
lname="hassan";
console.log(fname + " " + lname);

let arr=[1,2,"Ahmed","Malika","Zain",5,6];
for(let x=0;x<arr.length;x++){
    console.log(x +" " + arr[x])
};
arr[5]="Aalaa";
console.log(arr);
console.log(arr.length);
let array = [10,11,12,13,14,15,16,17,18,19,20];
let sum=0;
for (let j = 0; j < array.length; j++) {
    sum=sum+array[j];
    if (array[j] % 2 == 0){
        console.log("in index "+ j +" value is "+ array[j]+ " and this is even");
    }
    else{
        console.log("in index " + j +" value is "+array[j]+ " and this is odd");
    }
    }

    function print(name,age,jop){
        console.log("my name is" ,name);
        console.log("I am ", age , "years old");
        console.log("I am", jop);
    }
    print("aalaa",30,"civil Engineer");
    print("Malika",5,"student")
*/
/*function calc(Num1,Num2,Num3){
    return Num1+Num2+Num3
}
let sum = calc(10,15,25);
document.write(sum);
function pram(num){
    if (num % 2==0){
        console.log("even");
    }
    else{
        console.log("odd");
    }
}
pram(15);
function degree(degree1){
    if(degree1>=85){
        console.log("excellant");
    }
    else if(degree1>=75){
        console.log("very good");

    }
    else if(degree1>=65){
        console.log("good");

    }
    else if(degree1>=50){
        console.log("accepted!");

    }
    else{
        console.log("faild");
    }
}
degree(90);
degree(80);
degree(65);
degree(45);*/
let user={
    fName : "Aalaa",
    lName : "hassan",
    isAdult: true,
    age : 29,
    job : function(){
        console.log("front-end developer");
    }
};
console.log(user.fName);
console.log(user["lName"]);
for ( let i in user){
    console.log(i,user[i]);
}
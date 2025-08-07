let names = ["guli", "beku", "emir"];

// console.log(names.shift()); //gulli
// console.log(names.pop()); //emir

// names.unshift("jnjnj") //let names = ["jnjnj","guli", "beku", "emir"];
// names.push("0000")     //let names = ["guli", "beku", "emir", "0000"];
// console.log(names);

// ____________________________________________________________________________________
// let name = names.toReversed();
// console.log(name); //['emir', 'beku', 'guli']
// console.log(names);//["guli", "beku", "emir"];
// _______________________________________________________________________________________

// let name=names.reverse()
// console.log(name);//['emir', 'beku', 'guli']
// console.log(names);//['emir', 'beku', 'guli']

// ______________________________________________________________________________________________

let num = [1, 0, 4, 5, 6, 3, 2, 9, 8, 7];

// console.log(num.sort()); //[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
// console.log(num); //[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
//  ___________________________________________________________________________________________________________

// console.log(num.toSorted()); //[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
// console.log(num); // [1, 0, 4, 5, 6, 3, 2, 9, 8, 7]
// __________________________________________________________________________________________________________

// console.log(
//   num.sort(function (a, b) {
//     return b-a
//   })  //[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]

// );
// console.log(num);  //[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
// _____________________________________________________________________________________________________

// console.log(  num.sort(function(a,b){
//   return a-b

//  })); //[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// console.log(num); //[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// ________________________________________________________________________________________________________

// console.log(num.toSorted(function(a,b){
//   return a-b
// }));////[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// console.log(num);// [1, 0, 4, 5, 6, 3, 2, 9, 8, 7]

// _______________________________________________________________________________________________________

// const name=names.toSpliced(0,1)
// console.log(name); // ['beku', 'emir']
// console.log(names); //['guli', 'beku', 'emir']
// _______________________________________________________________________________________________________________

// const name=names.splice(0,1)
// console.log(name); // ['guli']
// console.log(names); //['beku', 'emir']

// __________________________________________________________________________________________________________________

// const firstChild="beku"

// const index=names.indexOf(firstChild)
// console.log(index);
// console.log(names[index]);
// ___________________________________________________________________________________

// let names = ["guli", "beku", "emir"];

// const newsss=names.map(function(name){

//         const newName=name.toUpperCase()
//         return newName

// })

// console.log(names);
// console.log(newsss);

// const firstChild="beku"

// const index=names.indexOf(firstChild)

// const newNames=names.with(index,"Bekjan")
// console.log(newNames);

// const newName=names.map((el)=>{
//     if(el==="beku"){
//        return "Bekjan"

//     }else{
//       return  el

//     }
// })

// console.log(newName);

// ________________________________________________________________________________________________

// const newName=names.includes("beku")
// const newNames=names.indexOf("beku") !== -1
// console.log(newNames);

// const newName=names.findIndex((name)=>name==="emir")
// console.log(newName);

// _____________________________________________________________________________________________________

const people = [
  { name: "aaaa", budjet: 888 },
  { name: "aaaabbb", budjet: 888999 },
  { name: "aaaaccc", budjet: 888000 },
  { name: "aaaaddd", budjet: 888555 },
];

// let findedPerson
// for(let person of people){
// if(person.name==="aaaa"){
//     findedPerson=person
// }
// }

// console.log(findedPerson);
// console.log(people);

// const findedPerson=people.findIndex((person)=>{
//     if(person.name==="aaaaddd"){
//         return person
//     }
// })

// console.log(findedPerson);

// const findedPerson=people.findIndex((el)=>el.name==="aaaaccc")

// console.log(people[findedPerson]);

// const findedPerson=people.findIndex((el)=>el.name==="aaaaccc")
// console.log(findedPerson);

// console.log(people.with(findedPerson,4444));

// _________________________________________________________________________

// const filtered=people.filter((el)=>el.budjet>5000) // [{},{}]
// const filteredmap=people.map((el)=>el.budjet>5000)  // [false,true]

// console.log(filtered);
// console.log(filteredmap);
// console.log(people);

// const filtered=people.map(function(el){
//     return {...el, sum:"gul"}
// })

// console.log(filtered);

// __________________________________________________________________________________

// let sums=0
// const sum=people.filter((el)=>{
//     if(el.budjet>5000){
//         console.log(el.budjet);

//         return sums=sums+el.budjet
//         console.log(sums);

//     }
// })

// console.log(sums);

let sums = 0;

// const sum=people.map((el)=>{
//     if(el.budjet>5000){
//         return sums=sums+el.budjet
//     }
// })

// console.log(sums);

// _______________________________________________________________

// const fff=people.forEach((el)=>{
//    if(el.budjet>888000){
//     return sums +=el.budjet
//    }
// }
// )

// console.log(sums);

// const filter=people.filter((el)=>el.budjet>888).map(p=>p.budjet).reduce((acc,p)=>acc+p,0)
// console.log(filter);

// const fff=people.reduce((acc,el)=>acc+el.budjet,0)
// console.log(fff);

// const budj=(p)=>p.budjet>5000

// const pickBudj=(p)=>p.budjet

// const filtered=people.filter(budj).map(pickBudj).reduce((acc,el)=>acc+el,0)
// console.log(filtered);
// ________________________________________________________________________________________________

// const peoples = "aaaa bbbbbbbb ccccccccc";

// const result = peoples.split("").toReversed().join('')
// console.log(result);


// ____________________________________________________________________________________________________




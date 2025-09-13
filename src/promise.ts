let firstFunction:any=()=>{
    return new Promise((resolve,reject)=>{
        console.log("Hello!");
        setTimeout(()=>{
            const error:boolean=true;
            if(error){
                reject(false);
            }
            resolve(true);
        },2000)

    })
 
  
}

let secondFunction:any=()=>{
    console.log("World!");
}




firstFunction()
.then(secondFunction)
.catch(console.log("error"));
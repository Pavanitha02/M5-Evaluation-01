async function runSequential(tasks,delay){
    for(let task in tasks){
        // await task();
        await new Promise((resolve)=>
        setTimeout(resolve,delay));
        
    }
}
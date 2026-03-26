export  const chatService = async(prompts:string)=>{
    const controller = new AbortController();
    const timeout = setTimeout(() => {
        controller.abort();
    }, 10000);

    try{
         const res = await fetch("http://localhost:11434/api/generate",{
               method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "tinyllama",
                prompt: prompts,
                stream: false,
                options: {
                    temperature: 0.6,
                }
            }),
            signal:controller.signal
         }) 

         clearTimeout(timeout);

         if(!res.ok){
            throw new Error(`Http Code ${res.status}`);
         }

         const data = await res.json();
         return data.response;

    }catch(err:any){
        if(err.name==="AbortError"){
            throw new Error("Request timed Out")
        }
        throw err;
    }
}
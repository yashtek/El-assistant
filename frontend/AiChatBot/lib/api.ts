const BASE_URL=process.env.NEXT_PUBLIC_API_URL;

export const chatGeneration = async()=>{
    try{
        const res = await fetch(`${BASE_URL}`,{
            method:"POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
        })
        const data = await res.json();
        if(!res.ok){
           throw new Error(data.error || "Failed to create chat");
        }
        return data;
    }catch (err: any) {
    console.error("Create Chat Error:", err.message);
    throw err;
  }
}

export const sendMessage = async (data: {
  chatId: string;
  prompts: string;
}) => {
  try {
    const res = await fetch(`${BASE_URL}/message`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.error || "Message failed");
    }

    return result;
  } catch (err: any) {
    console.error("Send Message Error:", err.message);
    throw err;
  }
};

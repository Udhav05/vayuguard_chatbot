const OLLAMA_URL = "http://localhost:11434/api/embed";
const EMBED_MODEL = "nomic-embed-text"; 

export async function embedText(text) {


    const response = await fetch(OLLAMA_URL, {
        method : "POST",
        headers :{ "Content-Type" : "application/json"},
        body : JSON.stringify({


            model : EMBED_MODEL,
            input : text

        })

   
    });

    if(!response.ok){
        throw new Error (res.status(400).json("Data not fetched"))
    }
    const data = await response.json();

    return data.embeddings[0];

}
/* 
    Variável - Pedacinho de memória
    que eu posso guardar o que eu quiser




let nome = "Saulo"
let sobrenome = "Pascoalino"


console.log(nome)
console.log(sobrenome)
*/

      

let botao = document.querySelector(".botao-gerar")
let chave = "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"
let endereco = "https://api.groq.com/openai/v1/chat/completions"

async function gerarCodigo(){
    let textoUsuario = document.querySelector(".caixa-texto").value
    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-cogido")
    
    let resposta = await fetch(endereco,{
        method: "POST",
        headers:{
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"
        }
    })
}

body: JSON.stringify({
    model: "llama-3.3-70b-versatile",
    messages:{
        role: "system",
        content: "VVocê é um gerador de código HTML e CSS. Responda SOMENTE com código puro. NUNCA use crases, markdown ou explicações. Formato: primeiro <style> com o CSS, depois o HTML. Siga EXATAMENTE o que o usuário pedir. Se pedir algo quicando, use translateY no @keyframes. Se pedir algo girando, use rotate"

    },
    
        role: "user",
        content: textoUsuario
    
    
})


let dados = await resposta.json()
let resultado = dados.choices[0].message.content

blocoCodigo.textContent = resultado
resultadoCodigo.srcdoc = resultado


 botão.addEventListener("click", gerarCodigo) 

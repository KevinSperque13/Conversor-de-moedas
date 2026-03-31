// Cotação de moeda do dia.
const USD = 5.27
const EUR = 6.05
const GBP = 6.96

// Obtendo os elemento do formulário.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// manipulando o input amount para recer somente números.
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g 
  amount.value = amount.value.replace
  (hasCharactersRegex, "")
}) 

// Captando o evento de submit (enviar) no formulário.
form.onsubmit = (event) => {
  event.preventDefault()

  switch(currency.value){
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break
      case "EUR":
        convertCurrency(amount.value, EUR, "€")
        break
        case "GBP":
        convertCurrency(amount.value, GBP, "£")
        break
  }
}

// Função para converter a moeda.
function convertCurrency(amount, price, symbol){
  try {
    // Exibindo a cotação da moeda selecionada.
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
   // Calcula o resultado.
    let total = amount * price

    if(isNaN(total)){
      return alert("Por favor, digite o valor corretamente para converter.")
    }

    // formatar o valor total.    
    total = formatCurrencyBRL(total).replace("R$", "")
    // Exibe o resultado total.
    result.textContent = `${total} Reais`


    // Aplica a classe que exibe o footer para mostrar o resultado
    footer.classList.add("show-result")

  } catch (error) {
    console.log(error)

    // Remove a classe do footer removendo ele da tela.
    footer.classList.remove("show-result")
    alert("Não foi possível converter. Tente novamente mais tarde.")
  }
}
// Formata a moeda em Real Brasileiro
function formatCurrencyBRL(value){
  // COnverte para número para utilizar o toLocaleString para formatar no padão BRL (R$ 00,00)
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}
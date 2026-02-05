//inizializzo la somma
const somma=0
//avvio del ciclo
for (let i = 0 ; i<10 ; i++) {
    //prompt dei numeri
    const inputUser=prompt("inserisci numero")
    //coverto la stringa in numeri
    const numero=parseInt(inputUser);
    //somma dei numeri inseriti dall'utente
    somma=somma+numero;
}
//risultato finale dei numeri inseriti dall'utente
console.log("la somma dei numeri inseriti dall'utente",somma)
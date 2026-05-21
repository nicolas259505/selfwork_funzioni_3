function ContaCifre() {
    let n = Number(prompt(`Inserisci un numero positivo`));

    if (n >= 0 && n < 10){
        console.log(` Il numero ${n} ha 1 cifra`);

    }else if (n >= 10 && n < 100){
        console.log(` Il numero ${n} ha 2 cifre`);
    }else if (n >= 100 && n < 1000){
        console.log(` Il numero ${n} ha 3 cifre`);
    }else if (n >= 1000 && n < 10000){
        console.log(` Il numero ${n} ha 4 cifre`);
    }else {
        console.log(` Il numero ${n} è troppo grande o è negativo`);
    }
}

ContaCifre();
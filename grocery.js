function listItems() {
    const groceries = ["Carrots", "Kales", "Cabbage", "Lettuce"];

    for (let i = 0; i < groceries.length; i++) {
        console.log(`${i + 1}. ${groceries[i]}`);
    }
}

listItems(); 
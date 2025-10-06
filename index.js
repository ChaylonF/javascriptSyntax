let gender = ['male', 'female', 'Non-Binary'];
let hair = ['bald', 'buzz cut', 'short', 'shoulder-length', 'long', 'curly', 'straight', 'braids', 'dreadlocks', 'mohawk', 'ponytail', 'bun'];
let accessories = ['glasses', 'sunglasses', 'hat', 'beanie', 'baseball cap', 'bandana', 'scarf', 'earrings', 'necklace', 'watch'];
let shirt = ['t-shirt', 'polo shirt', 'button-up shirt', 'hoodie', 'sweater', 'tank top', 'jacket', 'blazer', 'flannel', 'jersey', 'sweatshirt'];
let pants = ['jeans', 'shorts', 'sweatpants', 'cargo pants', 'dress pants', 'leggings', 'track pants', 'overalls'];
let colours = ['black', 'white', 'gray', 'blue', 'red', 'green', 'yellow', 'orange', 'purple', 'brown', 'pink', 'navy'];


function randomObject(arr) {
    let randIndex = Math.floor(Math.random() * arr.length);
    return arr[randIndex];
}

function age() {
    return Math.floor(Math.random() * 50 + 20);
}

console.log(`The suspect was a ${randomObject(gender)} aged ${age()} years old with ${randomObject(hair)} hair and ${randomObject(accessories)}. The suspect was wearing a ${randomObject(colours)} ${randomObject(shirt)} with ${randomObject(colours)} ${randomObject(pants)}.`);
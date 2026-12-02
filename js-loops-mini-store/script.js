// initialize our inventory array
let inventory = ["apple", "banana", "carrot", "dill", "eggplant", "gourd"];

// display a heading
console.log("Store Inventory:")

// loop starting at 0, incrementing i as long as it's less than the number of items in our inventory
for (let i = 0; i < inventory.length; i++) {
    // write the "i"th item to the console
    console.log(inventory[i]);
}

// tested with two items, only apple and banana got shown
// tested with 5 items, all got shown without changing the loop
// it still worked after adding a sixth item.
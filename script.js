// Code Question 1
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

// const hamburger = { name: "Cheese Burger", weight: 250 };
// const secondBurger = hamburger;
// secondBurger.name = 'Double Cheese Burger';
// secondBurger.weight = 500;

// console.log(hamburger.name); // ?
// console.log(secondBurger.name ); // ?

// Output: 
// hamburger.name = "Double Cheese Burger"
// secondBurger.name = "Double Cheese Burger"
// Perché: secondBurger è un riferimento allo stesso oggetto di hamburger.
// Oggetti creati: 1 (solo l’oggetto hamburger).

//-----------------------------------------------------------------------------------

// Code Question 2
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

// const hamburger = { 
// 	name: "Cheese Burger", 
// 	weight: 250,
// 	ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
// };
// const secondBurger = {...hamburger};
// secondBurger.ingredients[0] = "Salad";
// console.log(hamburger.ingredients[0]); // ?
// console.log(secondBurger.ingredients[0]); // ?

// Output: 
// hamburger.ingredients[0] = "Salad"
// secondBurger.ingredients[0] = "Salad"
// Perché: {...hamburger} fa shallow copy; l’array ingredients resta condiviso.
// Oggetti creati: 3
// hamburger
// ingredients (array)
// secondBurger (nuovo oggetto top-level)

//-----------------------------------------------------------------------------------

// Code Question 3
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// const hamburger = { 
// 	name: "Cheese Burger", 
// 	weight: 250,
// 	maker: {
// 		name: "Anonymous Chef",
// 		restaurant: {
// 			name: "Hyur's Burgers",
// 			address: "Main Street, 123",
// 			isOpen: true,
// 		},
// 		age: 29
// 	}
// };
// const secondBurger = structuredClone(hamburger);
// const thirdBurger = structuredClone(hamburger);

// Oggetti creati totali: 9
// Dettaglio
// Originali: hamburger (1), maker (2), restaurant (3)
// structuredClone(hamburger) => +3 (clona tutti i livelli) = 6
// Secondo structuredClone(hamburger) => +3 = 9

//-----------------------------------------------------------------------------------

// Code Question 4
// const chef = {
// 	name: "Chef Hyur",
// 	age: 29,
// 	makeBurger: (num = 1) => {
// 		console.log(`Ecco ${num} hamburger per te!`);
// 	},
// }

// const restaurant = {
// 	name: "Hyur's Burgers",
// 	address: {
// 		street: 'Main Street',
// 		number: 123,
// 	},
// 	openingDate: new Date(2025, 3, 11),
// 	isOpen: false,
// };
// Qual è il metodo migliore per clonare chef, e perché?
// Shallow copy: { ...chef } o Object.assign({}, chef)
// Motivo: contiene funzioni (metodi). structuredClone non supporta le funzioni (DataCloneError). Copiarle per riferimento va bene.

// Qual è il metodo migliore per clonare restaurant, e perché?
// Deep copy con structuredClone(restaurant)
// Motivo: ha annidamento e una Date (openingDate) che va preservata come oggetto Date (JSON la trasformerebbe in stringa; lo spread è solo shallow).

//-----------------------------------------------------------------------------------

// Code Question 5
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// const hamburger = { 
// 	name: "Cheese Burger", 
// 	weight: 250,
// 	maker: {
// 		name: "Anonymous Chef",
// 		restaurant: {
// 			name: "Hyur's Burgers",
// 			address: "Main Street, 123",
// 			isOpen: true,
// 		},
// 		age: 29
// 	}
// };

// const newRestaurant = {...hamburger.maker.restaurant};
// newRestaurant.name = "Hyur's II";
// newRestaurant.address = "Second Street, 12";
// const secondBurger = {...hamburger};
// secondBurger.maker.restaurant = newRestaurant;
// secondBurger.maker.name = "Chef Hyur";

// console.log(hamburger.maker.name); // ?
// console.log(secondBurger.maker.name); // ?
// console.log(hamburger.maker.restaurant.name); // ?
// console.log(secondBurger.maker.restaurant.name); // ?

// Output: 
// hamburger.maker.name → "Chef Hyur"
// secondBurger.maker.name → "Chef Hyur"
// hamburger.maker.restaurant.name → "Hyur's II"
// secondBurger.maker.restaurant.name → "Hyur's II"
// Perché
// {...hamburger} è shallow → maker è condiviso.
// Assegnando secondBurger.maker.restaurant = newRestaurant cambi il medesimo maker condiviso, quindi anche hamburger.maker.restaurant punta al nuovo oggetto.
// Cambiando secondBurger.maker.name modifichi anche hamburger.maker.name.
// Oggetti creati: 5
// hamburger
// maker
// restaurant (originale)
// newRestaurant (spread del restaurant)
// secondBurger (spread top-level)

//-----------------------------------------------------------------------------------

// Code Question 6
// const chef = {
// 	name: "Chef Hyur",
// 	age: 29,
// 	makeBurger: (num = 1) => {
// 		console.log(`Ecco ${num} hamburger per te!`);
// 	},
// 	restaurant: {
// 		name: "Hyur's Burgers",
// 		welcomeClient: () => {
// 			console.log("Benvenuto!");
// 		},
// 		address: {
// 			street: 'Main Street',
// 			number: 123,
// 			showAddress: () => {
// 				console.log("Main Street 123");
// 			}
// 		},
// 		isOpen: true,
// 	}
// }
// Qual è il metodo migliore per clonare l’oggetto chef, e perché?
// Né JSON.parse(JSON.stringify(...)) (perde funzioni e tipi speciali), né structuredClone (fallisce con funzioni).

// Soluzione: deep clone personalizzato che:
// clona in profondità oggetti/array;
// mantiene i metodi (funzioni) per riferimento;
// gestisce tipi come Date, Map, Set se servono.




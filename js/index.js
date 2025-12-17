var meals =[
{
    //one meal
    name:"BBQ Pulled Pork",
    desc:"Slow-cooked tender pork in smoky barbecue sauce",
    difficulty:"Easy",
    region:"American",
    rating:4.7,
    reviews:420,
    PrepTime:15,
    CookTime:220,
    Servings:4,
    isExtended:true,
    Ingredients:["1kg pork shoulder","1 cup BBQ sauce","1/2 cup apple cider vinegar","2 tablespoons brown sugar",
        "1 tablespoon paprika","1 tablespoon garlic powder","Burger buns","Coleslaw for serving"],
    Instructions:["Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
            "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
            "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
            "Remove pork and shred with two forks. Discard excess fat.",
            "Return shredded pork to slow cooker, mix with BBQ sauce.",
            "Serve on toasted buns with coleslaw on top."],
    ChefsTips:["Use pork shoulder for best results - it stays moist","Let pork rest before shredding for juicier meat",
        "Make your own BBQ sauce for better flavor","Leftovers freeze well for up to 3 months"],

    Nutrition:{
        Calories:620,
        Protein:48,
        Carbohydrates:52,
        Fat:22,
        Fiber:3,
        Sodium:1180
    },
    imgSource:"https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop"
},
{
    //2 meal
    name:"Beef Tacos",
    desc:"Flavorful Mexican tacos with seasoned ground beef",
    difficulty:"Easy",
    region:"American",
    rating:4.6,
    reviews:420,
    PrepTime:20,
    CookTime:220,
    Servings:4,
    isExtended:true,
    Ingredients:["500g ground beef","8 taco shells","1 onion, diced","2 tablespoons taco seasoning",
        "Shredded lettuce","Diced tomatoes","Shredded cheddar cheese","Sour cream","Salsa"],
    Instructions:["Heat a large skillet over medium-high heat. Cook ground beef until browned.",
            "Add diced onion and cook until softened, about 5 minutes.",
            "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
            "Warm taco shells according to package directions.",
            "Fill each shell with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."],
    ChefsTips:["Drain excess fat from beef for healthier tacos",
        "Warm shells in oven for better texture",
        "Prepare all toppings before cooking beef",
        "Use ground turkey for a lighter option"],

    Nutrition:{
        Calories:420 ,
        Protein:26,
        Carbohydrates:32,
        Fat:20,
        Fiber:4,
        Sodium:780
    },
    imgSource:"https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop"
},
    // meal 3
{
     name:"Beef Tacos",
    desc:"Flavorful Mexican tacos with seasoned ground beef",
    difficulty:"Easy",
    region:"American",
    rating:4.9,
    reviews:420,
    PrepTime:90,
    CookTime:12,
    Servings:2,
    isExtended:false,
    Ingredients:["300g pizza dough",
        "200g crushed tomatoes",
        "250g fresh mozzarella",
        "Fresh basil leaves",
        "2 tablespoons olive oil",
        "2 cloves garlic, minced",
        "Salt and pepper to taste",
        "Parmesan cheese for topping"
    ],
    Instructions:["Let pizza dough come to room temperature and rest for 1 hour.",
            "Preheat oven to maximum temperature (usually 250°C/480°F).",
            "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
            "Roll out dough on a floured surface to desired thickness.",
            "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
            "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."],
    ChefsTips:["Use a pizza stone for crispier crust",
        "Don't overload with toppings - less is more",
        "Add basil after baking to keep it fresh",
        "Let dough rest properly for best texture"],

    Nutrition:{
        Calories:580 ,
        Protein:24,
        Carbohydrates:68,
        Fat:22,
        Fiber:4,
        Sodium:920
    },
    imgSource:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop" 

},
     // meal 4

{
     name:"Vegetable Curry",
    desc:"Hearty vegetarian curry with coconut milk",
    difficulty:"Easy",
    region:"Asian",
    rating:4.6,
    reviews:289,
    PrepTime:20,
    CookTime:30,
    Servings:4,
    isExtended:false,
    Ingredients:["2 potatoes, cubed",
        "1 cauliflower, florets",
        "2 carrots, sliced",
        "1 can chickpeas",
        "400ml coconut milk",
        "3 tablespoons curry powder",
        "1 onion, diced",
        "3 cloves garlic, minced",
        "Fresh spinach"
    ],
    Instructions:["Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
        "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted.",
            "Serve hot over basmati rice or with naan bread."
            ],
    ChefsTips:["Add vegetables in order of cooking time needed",
        "Adjust curry powder amount to taste",
        "Use full-fat coconut milk for creamier curry",
        "Add protein like tofu or paneer if desired"],

    Nutrition:{
        Calories:380 ,
        Protein:14,
        Carbohydrates:48,
        Fat:16,
        Fiber:14,
        Sodium:480
    },
    imgSource:"https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop" 

},
    // meal 5

{
     name:"Chicken Stir-Fry",
    desc:"Quick and healthy stir-fry with colorful vegetables",
    difficulty:"Easy",
    region:"Asian",
    rating:4.5,
    reviews:324,
    PrepTime:15,
    CookTime:15,
    Servings:4,
    isExtended:false,
    Ingredients:["500g chicken breast, sliced",
        "2 bell peppers, sliced",
        "1 broccoli head, florets",
        "2 carrots, julienned",
        "3 tablespoons soy sauce",
        "2 tablespoons oyster sauce",
        "1 tablespoon sesame oil",
        "2 cloves garlic, minced",
        "Fresh ginger, grated"
    ],
    Instructions:["Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
        "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
            "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
            "Serve immediately over steamed rice or noodles."
            ],
    ChefsTips:["Cut all ingredients before starting to cook",
        "Keep heat high for authentic stir-fry texture",
        "Don't overcrowd the wok or vegetables will steam",
        "Add cashews or peanuts for extra crunch"],

    Nutrition:{
        Calories:320 ,
        Protein:34,
        Carbohydrates:18,
        Fat:12,
        Fiber:8,
        Sodium:840
    },
    imgSource:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop" 

},

];

var lastIndex = -1;
function generateRandomMealIndex() {
    var randomIndex = Math.floor(Math.random() * meals.length );
    while(randomIndex === lastIndex ){
        randomIndex = Math.floor(Math.random() * meals.length );
    }
    lastIndex = randomIndex;
    displayMeal (randomIndex);
}


function displayMeal (index){
    var meal = meals[index];
    console.log(meal);
    for(var propertyName in meal){
        if(propertyName === `imgSource`){
            document.getElementById(propertyName).setAttribute("src", meal[propertyName]);

        }
      else if (propertyName === `Ingredients` || propertyName === `Instructions` ||propertyName === `ChefsTips`  ){
        var cartona ='';
        for(var i = 0; i < meal[propertyName].length ; i++){
            cartona +=`<li>${i + 1} - ${meal[propertyName][i]}</li>`
        }
        document.getElementById(propertyName).innerHTML = cartona;
      }
      else if(propertyName === `isExtended`){
        if(meal[propertyName] == true){
            document.getElementById(propertyName).classList.add("d-block");
             document.getElementById(propertyName).classList.remove("d-none");
        }
        else {
            document.getElementById(propertyName).classList.add("d-block");
             document.getElementById(propertyName).classList.remove("d-none");
        }
      }
      else if(propertyName === `Nutrition`){
        for(var NutritionName in meal[propertyName]){
            console.log(NutritionName);
             document.getElementById(NutritionName).innerHTML = meal[propertyName][NutritionName];
        }
      }
      else {
        document.getElementById(propertyName). innerHTML = meal[propertyName];
      }
    }
}






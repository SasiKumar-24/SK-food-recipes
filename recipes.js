
const recipes = [
    // VEG - 15
    { id: 1, name: "Pongal", category: "Veg", image: "images/veg/Pongal.jpg" },
    { id: 2, name: "Plain Idiyappam", category: "Veg", image: "images/veg/Plain Idiyappam.jpg" },
    { id: 3, name: "Paper Roast", category: "Veg", image: "images/veg/Paper roast.jpg" },
    { id: 4, name: "Pasta", category: "Veg", image: "images/veg/Pasta.jpg" },
    { id: 5, name: "Upma", category: "Veg", image: "images/veg/Upma.jpg" },
    { id: 6, name: "Veg Pulao", category: "Veg", image: "images/veg/Veg Pulao.jpg" },
    { id: 7, name: "Tomato Rice", category: "Veg", image: "images/veg/Tomato Rice.jpg" },
    { id: 8, name: "Curd Rice", category: "Veg", image: "images/veg/Curd Rice.jpg" },
    { id: 9, name: "Sambar Rice", category: "Veg", image: "images/veg/Sambar Rice.jpg" },
    { id: 10, name: "Semiya Payasam", category: "Veg", image: "images/veg/Semiya payasam.jpg" },
    { id: 11, name: "Tomato Puli Rasam", category: "Veg", image: "images/veg/Tomato puli rasam.jpg" },
    { id: 12, name: "Kesari", category: "Veg", image: "images/veg/Kesari.jpg" },
    { id: 13, name: "Murungai Keerai Kootu", category: "Veg", image: "images/veg/Murungai keerai kootu.jpg" },
    { id: 14, name: "Potato Fry", category: "Veg", image: "images/veg/Potato Fry.jpg" },
    { id: 15, name: "Sambar", category: "Veg", image: "images/veg/Sambar.jpg" },

    // NON-VEG - 22
    { id: 16, name: "Chicken Biryani", category: "Non-Veg", image: "images/nonveg/Chicken Biryani.jpg" },
    { id: 17, name: "Chicken 65", category: "Non-Veg", image: "images/nonveg/Chicken 65.jpg" },
    { id: 18, name: "Chicken Noodles", category: "Non-Veg", image: "images/nonveg/chicken noodles.jpg" },
    { id: 19, name: "Chicken Rice", category: "Non-Veg", image: "images/nonveg/Chicken Rice.jpg" },
    { id: 20, name: "Chicken Kari Dosa", category: "Non-Veg", image: "images/nonveg/Chicken Kari Dosa.jpg" },
    { id: 21, name: "Chicken Gravy", category: "Non-Veg", image: "images/nonveg/chicken gravy.jpg" },
    { id: 22, name: "Chicken Soup", category: "Non-Veg", image: "images/nonveg/Chicken soup.jpg" },
    { id: 23, name: "Grill Chicken", category: "Non-Veg", image: "images/nonveg/Grill Chicken.jpg" },
    { id: 24, name: "Tandoori Chicken", category: "Non-Veg", image: "images/nonveg/Tandoori chicken.jpg" },
    { id: 25, name: "Pepper Chicken", category: "Non-Veg", image: "images/nonveg/Pepper chicken.jpg" },
    { id: 26, name: "Nattu Kozhi Kulambu", category: "Non-Veg", image: "images/nonveg/Nattu Kozhi Kulambu.jpg" },
    { id: 27, name: "Parotta with Chicken", category: "Non-Veg", image: "images/nonveg/parotta with chicken.jpg" },
    { id: 28, name: "Kothu Parotta", category: "Non-Veg", image: "images/nonveg/kotthu parotta.jpg" },
    { id: 29, name: "Fish Fry", category: "Non-Veg", image: "images/nonveg/Fish fry.jpg" },
    { id: 30, name: "Fish Gravy", category: "Non-Veg", image: "images/nonveg/Fish gravy.jpg" },
    { id: 31, name: "Mutton Biryani", category: "Non-Veg", image: "images/nonveg/Mutton Biryani.jpg" },
    { id: 32, name: "Mutton Chukka", category: "Non-Veg", image: "images/nonveg/Mutton chukka.jpg" },
    { id: 33, name: "Mutton Gravy", category: "Non-Veg", image: "images/nonveg/Mutton gravy.jpg" },
    { id: 34, name: "Mutton Kari Dosa", category: "Non-Veg", image: "images/nonveg/Mutton Kari Dosa.jpg" },
    { id: 35, name: "Mutton Pepper Fry", category: "Non-Veg", image: "images/nonveg/Mutton pepper fry.jpg" },
    { id: 36, name: "Botti Fry", category: "Non-Veg", image: "images/nonveg/Botti Fry.jpg" },
    { id: 37, name: "Prawn Fry", category: "Non-Veg", image: "images/nonveg/Prawn Fry.jpg" },

    // SWEETS - 8
    { id: 38, name: "Badusha", category: "Sweets", image: "images/sweets/badusha.jpg" },
    { id: 39, name: "Bread Halwa", category: "Sweets", image: "images/sweets/bread halwa.jpg" },
    { id: 40, name: "Gulab Jamun", category: "Sweets", image: "images/sweets/Gulab Jamun.jpg" },
    { id: 41, name: "Kadalai Mittai", category: "Sweets", image: "images/sweets/Kadalai mittai.jpg" },
    { id: 42, name: "Mothichoor Laddu", category: "Sweets", image: "images/sweets/mothy Laddu.jpg" },
    { id: 43, name: "Mysore Pak", category: "Sweets", image: "images/sweets/Mysorepak.jpg" },
    { id: 44, name: "Rasgulla", category: "Sweets", image: "images/sweets/Rasgulla.jpg" },
    { id: 45, name: "Wheat Halwa", category: "Sweets", image: "images/sweets/Wheat halwa.jpg" },

    // BEVERAGES - 14
    { id: 46, name: "Apple Juice", category: "Beverages", image: "images/beverages/Apple juice.jpg" },
    { id: 47, name: "Orange Juice", category: "Beverages", image: "images/beverages/Orange juice.jpg" },
    { id: 48, name: "Pomegranate Juice", category: "Beverages", image: "images/beverages/Pomegranate Juice.jpg" },
    { id: 49, name: "Grape Juice", category: "Beverages", image: "images/beverages/Grape juice.jpg" },
    { id: 50, name: "Badam Milk", category: "Beverages", image: "images/beverages/Badam milk.jpg" },
    { id: 51, name: "Rose Milk", category: "Beverages", image: "images/beverages/Rose Milk.jpg" },
    { id: 52, name: "Lemon Juice", category: "Beverages", image: "images/beverages/Lemon juice.jpg" },
    { id: 53, name: "Tea", category: "Beverages", image: "images/beverages/Tea.jpg" },
    { id: 54, name: "Coffee", category: "Beverages", image: "images/beverages/Coffee.jpg" },
    { id: 55, name: "Horlicks", category: "Beverages", image: "images/beverages/Horlicks.jpg" },
    { id: 56, name: "Oreo Milkshake", category: "Beverages", image: "images/beverages/Oreo milkshake.jpg" },
    { id: 57, name: "Hot Chocolate", category: "Beverages", image: "images/beverages/Hot Chocolate.jpg" },
    { id: 58, name: "Cappuccino", category: "Beverages", image: "images/beverages/cappuccino.jpg" },
    { id: 59, name: "Caffe Mocha", category: "Beverages", image: "images/beverages/Caffe Mocha.jpg" }
];

const recipeDetails = {
    1: {
        prepTime: "10 minutes",
        cookTime: "25 minutes",
        servings: "3",
        ingredients: [
            "Raw rice - 1 cup",
            "Moong dal - 1/4 cup",
            "Water - 4 cups",
            "Ghee - 3 tablespoons",
            "Black pepper - 1 teaspoon",
            "Cumin seeds - 1 teaspoon",
            "Ginger (chopped) - 1 tablespoon",
            "Cashews - 10",
            "Curry leaves - 1 sprig",
            "Salt - to taste"
        ],
        steps: [
            "Wash the rice and moong dal together until the water runs clear.",
            "Dry roast the moong dal for 2 minutes until aromatic.",
            "Add rice, dal, water and salt to a pressure cooker.",
            "Pressure cook for 4 to 5 whistles until soft and mushy.",
            "Heat ghee in a small pan. Add cashews and fry until golden.",
            "Add pepper, cumin, ginger and curry leaves. Fry briefly.",
            "Pour the seasoning over the cooked rice and dal.",
            "Mix well and serve hot."
        ],
        tips: "Use freshly crushed pepper for a traditional flavour. Add a little hot water if the pongal becomes too thick."
    },

    2: {
        prepTime: "20 minutes",
        cookTime: "15 minutes",
        servings: "3",
        ingredients: [
            "Rice flour - 2 cups",
            "Water - 2 cups (approximately)",
            "Salt - 1/2 teaspoon",
            "Sesame oil - 1 teaspoon",
            "Grated coconut - 1/2 cup (for serving)"
        ],
        steps: [
            "Boil water with salt and sesame oil.",
            "Place rice flour in a mixing bowl.",
            "Gradually add hot water and mix with a spoon.",
            "When warm enough to handle, knead into a soft, smooth dough.",
            "Grease an idiyappam press and fill it with the dough.",
            "Press the dough into small circular nests on greased idli plates.",
            "Steam for 10 to 12 minutes until cooked.",
            "Allow to cool slightly and serve with coconut milk or kurma."
        ],
        tips: "Use fine, roasted idiyappam flour. The dough should be soft and warm, not dry or sticky."
    },

    3: {
        prepTime: "15 minutes",
        cookTime: "20 minutes",
        servings: "2",
        ingredients: [
            "Dosa rice - 2 cups",
            "Urad dal - 1/2 cup",
            "Fenugreek seeds - 1/2 teaspoon",
            "Cooked rice - 1/4 cup",
            "Salt - to taste",
            "Water - as needed",
            "Oil or ghee - as needed"
        ],
        steps: [
            "Wash and soak rice separately for 4 to 5 hours.",
            "Wash and soak urad dal and fenugreek seeds for 3 hours.",
            "Grind urad dal until fluffy.",
            "Grind rice with cooked rice into a smooth batter.",
            "Mix both batters with salt and allow to ferment overnight.",
            "Add a little water to make a pourable batter.",
            "Heat a dosa tawa and spread a ladle of batter into a very thin circle.",
            "Drizzle oil around the edges and cook until golden and crisp.",
            "Fold and serve hot with sambar and chutney."
        ],
        tips: "A well-seasoned hot tawa and properly fermented batter help create a thin, crispy paper roast."
    },

    4: {
        prepTime: "10 minutes",
        cookTime: "20 minutes",
        servings: "2",
        ingredients: [
            "Pasta - 2 cups",
            "Onion - 1 medium, chopped",
            "Tomato - 2, chopped",
            "Capsicum - 1/2 cup",
            "Garlic - 4 cloves, chopped",
            "Tomato sauce - 3 tablespoons",
            "Chilli flakes - 1/2 teaspoon",
            "Mixed herbs - 1 teaspoon",
            "Oil - 2 tablespoons",
            "Salt - to taste",
            "Grated cheese - 1/4 cup"
        ],
        steps: [
            "Boil water with salt in a large pot.",
            "Add pasta and cook according to the packet instructions.",
            "Drain the pasta and reserve a little pasta water.",
            "Heat oil in a pan and sauté garlic and onion.",
            "Add tomato and capsicum. Cook until slightly soft.",
            "Add tomato sauce, chilli flakes, herbs and salt.",
            "Add cooked pasta and toss well.",
            "Add a little reserved pasta water if needed.",
            "Top with grated cheese and serve hot."
        ],
        tips: "Do not overcook pasta. Keep it slightly firm so it holds its shape when tossed with the sauce."
    },

    5: {
        prepTime: "10 minutes",
        cookTime: "15 minutes",
        servings: "3",
        ingredients: [
            "Rava (semolina) - 1 cup",
            "Water - 2 1/2 cups",
            "Onion - 1 medium, chopped",
            "Green chillies - 2, slit",
            "Mustard seeds - 1/2 teaspoon",
            "Urad dal - 1 teaspoon",
            "Chana dal - 1 teaspoon",
            "Ginger - 1 teaspoon, chopped",
            "Curry leaves - 1 sprig",
            "Oil or ghee - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Dry roast the rava on low heat for 3 to 4 minutes. Keep aside.",
            "Heat oil in a pan and add mustard seeds.",
            "Add urad dal and chana dal and fry until golden.",
            "Add onion, green chillies, ginger and curry leaves.",
            "Sauté until the onion becomes soft.",
            "Pour in water and add salt. Bring to a boil.",
            "Reduce the heat and slowly add roasted rava while stirring continuously.",
            "Cover and cook on low heat for 3 to 4 minutes.",
            "Fluff gently and serve hot."
        ],
        tips: "Roast rava evenly and add it slowly to boiling water to prevent lumps. Add vegetables for a vegetable upma."
    },

    6: {
        prepTime: "15 minutes",
        cookTime: "25 minutes",
        servings: "4",
        ingredients: [
            "Basmati rice - 2 cups",
            "Mixed vegetables - 2 cups",
            "Onion - 1 large, sliced",
            "Tomato - 1, chopped",
            "Green chillies - 2",
            "Ginger-garlic paste - 1 tablespoon",
            "Mint leaves - 1/4 cup",
            "Coriander leaves - 1/4 cup",
            "Cinnamon - 1 small piece",
            "Cloves - 3",
            "Cardamom - 2",
            "Water - 3 cups",
            "Oil or ghee - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Wash and soak basmati rice for 20 minutes.",
            "Heat oil or ghee in a pressure cooker.",
            "Add cinnamon, cloves and cardamom.",
            "Add onion and green chillies and sauté until light golden.",
            "Add ginger-garlic paste and cook until its raw smell disappears.",
            "Add tomato, mint and coriander leaves.",
            "Add mixed vegetables and cook for 3 minutes.",
            "Drain the rice and add it to the cooker.",
            "Pour in water, add salt and mix gently.",
            "Pressure cook for 1 whistle on medium heat and allow pressure to release naturally.",
            "Fluff gently and serve with raita."
        ],
        tips: "Soaking rice helps the grains cook evenly. Avoid stirring too much after adding the rice."
    },

    7: {
        prepTime: "10 minutes",
        cookTime: "20 minutes",
        servings: "3",
        ingredients: [
            "Cooked rice - 3 cups",
            "Tomatoes - 3 medium, chopped",
            "Onion - 1, sliced",
            "Green chillies - 2",
            "Ginger-garlic paste - 1 teaspoon",
            "Mustard seeds - 1/2 teaspoon",
            "Urad dal - 1 teaspoon",
            "Chana dal - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Chilli powder - 1 teaspoon",
            "Curry leaves - 1 sprig",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Cook rice and spread it on a plate to cool.",
            "Heat oil in a pan and add mustard seeds.",
            "Add urad dal and chana dal and fry until golden.",
            "Add curry leaves, green chillies and onion.",
            "Sauté until the onion becomes soft.",
            "Add ginger-garlic paste and cook briefly.",
            "Add tomatoes, turmeric, chilli powder and salt.",
            "Cook until the tomatoes become soft and oil separates.",
            "Add cooked rice and mix gently.",
            "Cook for 2 minutes and serve."
        ],
        tips: "Use cooled rice to keep the grains separate. A little sesame oil gives tomato rice a traditional South Indian flavour."
    },

    8: {
        prepTime: "10 minutes",
        cookTime: "15 minutes",
        servings: "3",
        ingredients: [
            "Raw rice - 1 cup",
            "Water - 3 cups",
            "Thick curd - 1 cup",
            "Milk - 1/2 cup",
            "Ginger - 1 teaspoon, chopped",
            "Green chilli - 1, chopped",
            "Mustard seeds - 1/2 teaspoon",
            "Urad dal - 1 teaspoon",
            "Curry leaves - 1 sprig",
            "Coriander leaves - 2 tablespoons",
            "Oil - 1 tablespoon",
            "Salt - to taste"
        ],
        steps: [
            "Wash rice and cook with water until very soft.",
            "Mash the cooked rice gently and allow it to cool.",
            "Add milk and mix until creamy.",
            "Add curd and salt and mix well.",
            "Heat oil in a small pan.",
            "Add mustard seeds and allow them to splutter.",
            "Add urad dal, ginger, green chilli and curry leaves.",
            "Pour the seasoning over the curd rice.",
            "Garnish with coriander leaves and serve."
        ],
        tips: "Add curd only after the rice has cooled. For lunch boxes, add a little more milk to keep the rice creamy."
    },

    9: {
        prepTime: "15 minutes",
        cookTime: "30 minutes",
        servings: "4",
        ingredients: [
            "Raw rice - 1 cup",
            "Toor dal - 1/2 cup",
            "Mixed vegetables - 1 1/2 cups",
            "Tamarind - small lemon-sized ball",
            "Sambar powder - 2 tablespoons",
            "Turmeric powder - 1/4 teaspoon",
            "Onion - 1",
            "Tomato - 1",
            "Mustard seeds - 1/2 teaspoon",
            "Dried red chilli - 2",
            "Curry leaves - 1 sprig",
            "Ghee - 2 tablespoons",
            "Salt - to taste",
            "Water - as needed"
        ],
        steps: [
            "Wash rice and toor dal together.",
            "Add turmeric and water and pressure cook until soft.",
            "Soak tamarind in warm water and extract the juice.",
            "Cook the vegetables in a pot with tamarind water.",
            "Add onion, tomato, sambar powder and salt.",
            "Simmer until the vegetables are cooked.",
            "Add the cooked rice and dal mixture.",
            "Add water to adjust the consistency and mix well.",
            "Heat ghee in a pan and temper mustard seeds, red chillies and curry leaves.",
            "Pour the seasoning over the sambar rice and serve hot."
        ],
        tips: "Use freshly prepared sambar powder for a stronger aroma. Adjust tamarind according to the sourness of the tomatoes."
    },

    10: {
        prepTime: "5 minutes",
        cookTime: "20 minutes",
        servings: "4",
        ingredients: [
            "Semiya (vermicelli) - 1 cup",
            "Milk - 4 cups",
            "Sugar - 1/2 cup",
            "Ghee - 2 tablespoons",
            "Cashews - 10",
            "Raisins - 10",
            "Cardamom powder - 1/4 teaspoon",
            "Water - 1/2 cup"
        ],
        steps: [
            "Heat ghee in a pan.",
            "Fry cashews until golden and raisins until they puff up. Keep aside.",
            "In the same pan, roast semiya until lightly golden.",
            "Boil water and milk in a thick-bottomed vessel.",
            "Add roasted semiya and cook until soft.",
            "Add sugar and stir until dissolved.",
            "Simmer for a few minutes until the payasam thickens slightly.",
            "Add cardamom powder and fried nuts and raisins.",
            "Serve warm or chilled."
        ],
        tips: "Payasam thickens as it cools. Add a little warm milk before serving if it becomes too thick."
    },

    11: {
        prepTime: "10 minutes",
        cookTime: "15 minutes",
        servings: "4",
        ingredients: [
            "Tomatoes - 2 medium",
            "Tamarind - small gooseberry-sized ball",
            "Water - 3 cups",
            "Rasam powder - 1 tablespoon",
            "Turmeric powder - 1/4 teaspoon",
            "Black pepper - 1/2 teaspoon",
            "Cumin seeds - 1 teaspoon",
            "Garlic - 4 cloves",
            "Mustard seeds - 1/2 teaspoon",
            "Dried red chilli - 1",
            "Curry leaves - 1 sprig",
            "Coriander leaves - 2 tablespoons",
            "Oil or ghee - 1 teaspoon",
            "Salt - to taste"
        ],
        steps: [
            "Soak tamarind in warm water and extract the juice.",
            "Crush pepper, cumin and garlic coarsely.",
            "Mash the tomatoes and add them to a pot.",
            "Add tamarind water, turmeric, rasam powder and salt.",
            "Pour in water and simmer for 8 to 10 minutes.",
            "Add the crushed pepper, cumin and garlic.",
            "Heat oil or ghee in a small pan.",
            "Add mustard seeds, red chilli and curry leaves.",
            "Pour the tempering into the rasam.",
            "Switch off when it becomes frothy. Garnish with coriander leaves."
        ],
        tips: "Do not boil rasam for too long after it becomes frothy. Freshly crushed pepper and cumin give the best aroma."
    },

    12: {
        prepTime: "5 minutes",
        cookTime: "20 minutes",
        servings: "4",
        ingredients: [
            "Rava - 1 cup",
            "Sugar - 1 cup",
            "Water - 2 1/2 cups",
            "Ghee - 1/3 cup",
            "Cashews - 10",
            "Raisins - 10",
            "Cardamom powder - 1/4 teaspoon",
            "Food colour - a small pinch (optional)"
        ],
        steps: [
            "Heat a little ghee in a pan.",
            "Fry cashews and raisins until golden. Keep aside.",
            "In the same pan, roast rava on low heat until aromatic.",
            "Boil water in another vessel.",
            "Add the hot water slowly to the roasted rava while stirring.",
            "Cook until the rava absorbs the water and becomes soft.",
            "Add sugar and mix well.",
            "Add the remaining ghee gradually.",
            "Stir until the kesari becomes glossy and starts leaving the sides.",
            "Add cardamom powder, cashews and raisins. Serve warm."
        ],
        tips: "Add hot water carefully to avoid lumps. Add ghee gradually for a smooth, rich texture."
    },

    13: {
        prepTime: "15 minutes",
        cookTime: "25 minutes",
        servings: "4",
        ingredients: [
            "Murungai keerai (drumstick leaves) - 2 cups",
            "Moong dal - 1/2 cup",
            "Grated coconut - 1/2 cup",
            "Cumin seeds - 1 teaspoon",
            "Green chillies - 2",
            "Garlic - 3 cloves",
            "Mustard seeds - 1/2 teaspoon",
            "Urad dal - 1 teaspoon",
            "Dried red chilli - 1",
            "Turmeric powder - 1/4 teaspoon",
            "Oil - 1 tablespoon",
            "Salt - to taste",
            "Water - as needed"
        ],
        steps: [
            "Wash the drumstick leaves thoroughly and remove thick stems.",
            "Cook moong dal with turmeric and water until soft.",
            "Grind coconut, cumin and green chillies into a coarse paste.",
            "Heat oil in a pan and add mustard seeds.",
            "Add urad dal and dried red chilli.",
            "Add drumstick leaves and sauté until they wilt.",
            "Add the cooked moong dal and mix.",
            "Add the ground coconut mixture and salt.",
            "Cook for 4 to 5 minutes on low heat.",
            "Serve hot with rice."
        ],
        tips: "Remove thick stems before cooking. Do not overcook the leaves; cooking them just until tender preserves their colour and flavour."
    },

    14: {
        prepTime: "10 minutes",
        cookTime: "20 minutes",
        servings: "3",
        ingredients: [
            "Potatoes - 3 medium",
            "Onion - 1 small, sliced",
            "Chilli powder - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Mustard seeds - 1/2 teaspoon",
            "Urad dal - 1 teaspoon",
            "Curry leaves - 1 sprig",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Wash, peel and cut potatoes into small cubes.",
            "Boil the potatoes until just tender and drain.",
            "Heat oil in a pan and add mustard seeds.",
            "Add urad dal and curry leaves.",
            "Add sliced onion and sauté until soft.",
            "Add chilli powder, turmeric, coriander powder and salt.",
            "Add the cooked potatoes and mix gently.",
            "Cook on medium-low heat until the potatoes become golden and crisp.",
            "Serve hot with rice and sambar."
        ],
        tips: "Do not overboil the potatoes. Spread them in the pan and allow them to brown before stirring for a crispy fry."
    },

    15: {
        prepTime: "15 minutes",
        cookTime: "30 minutes",
        servings: "4",
        ingredients: [
            "Toor dal - 1/2 cup",
            "Tamarind - small lemon-sized ball",
            "Small onions - 10",
            "Tomato - 1",
            "Drumstick - 1, cut into pieces",
            "Carrot - 1, chopped",
            "Sambar powder - 2 tablespoons",
            "Turmeric powder - 1/4 teaspoon",
            "Mustard seeds - 1/2 teaspoon",
            "Dried red chilli - 2",
            "Fenugreek seeds - 1/4 teaspoon",
            "Curry leaves - 1 sprig",
            "Coriander leaves - 2 tablespoons",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Wash toor dal and pressure cook with turmeric and water until soft.",
            "Soak tamarind in warm water and extract the juice.",
            "Heat oil in a pot and add mustard seeds.",
            "Add fenugreek seeds, dried red chillies and curry leaves.",
            "Add small onions and sauté until soft.",
            "Add tomato and cook until mushy.",
            "Add drumstick, carrot, tamarind extract and salt.",
            "Add sambar powder and simmer until the vegetables are cooked.",
            "Mash the cooked dal and add it to the pot.",
            "Add water to adjust the consistency and simmer for 5 to 7 minutes.",
            "Garnish with coriander leaves and serve hot."
        ],
        tips: "Use small onions for authentic Tamil Nadu sambar flavour. Adjust the tamarind and sambar powder to your taste."
    },

    16: {
        prepTime: "20 minutes",
        cookTime: "40 minutes",
        servings: "4",
        ingredients: [
            "Basmati rice - 2 cups",
            "Chicken - 500 g",
            "Onion - 2, sliced",
            "Tomato - 2, chopped",
            "Curd - 1/2 cup",
            "Ginger-garlic paste - 2 tablespoons",
            "Green chillies - 3",
            "Biryani masala - 2 tablespoons",
            "Chilli powder - 1 teaspoon",
            "Mint leaves - 1/2 cup",
            "Coriander leaves - 1/2 cup",
            "Lemon juice - 1 tablespoon",
            "Cinnamon - 1 piece",
            "Cloves - 4",
            "Cardamom - 3",
            "Oil and ghee - 4 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Wash and soak basmati rice for 20 minutes.",
            "Marinate chicken with curd, ginger-garlic paste, chilli powder, biryani masala and salt for 20 minutes.",
            "Heat oil and ghee in a heavy-bottomed pot.",
            "Add cinnamon, cloves and cardamom.",
            "Add sliced onions and fry until golden.",
            "Add green chillies, tomatoes, mint and coriander leaves.",
            "Add marinated chicken and cook for 10 minutes.",
            "Add lemon juice and mix well.",
            "Add drained rice and the required hot water.",
            "Cover and cook on low heat until the rice and chicken are fully cooked.",
            "Rest for 10 minutes, fluff gently and serve."
        ],
        tips: "Use good-quality basmati rice and avoid stirring repeatedly after adding it. Ensure chicken is fully cooked before serving."
    },

    17: {
        prepTime: "20 minutes",
        cookTime: "20 minutes",
        servings: "4",
        ingredients: [
            "Boneless chicken - 500 g",
            "Ginger-garlic paste - 1 tablespoon",
            "Chilli powder - 1 1/2 teaspoons",
            "Turmeric powder - 1/4 teaspoon",
            "Pepper powder - 1/2 teaspoon",
            "Garam masala - 1/2 teaspoon",
            "Corn flour - 2 tablespoons",
            "Rice flour - 1 tablespoon",
            "Curd - 2 tablespoons",
            "Lemon juice - 1 tablespoon",
            "Curry leaves - 2 sprigs",
            "Oil - for deep frying",
            "Salt - to taste"
        ],
        steps: [
            "Cut chicken into medium-sized pieces and wash thoroughly.",
            "Add ginger-garlic paste, chilli powder, turmeric, pepper and garam masala.",
            "Add corn flour, rice flour, curd, lemon juice and salt.",
            "Mix well and marinate for at least 30 minutes.",
            "Heat oil in a deep frying pan.",
            "Fry chicken pieces in batches over medium heat until golden and cooked through.",
            "Fry curry leaves separately until crisp.",
            "Drain excess oil and garnish with curry leaves.",
            "Serve hot."
        ],
        tips: "Marinate longer for better flavour. Fry in small batches so the oil temperature does not drop."
    },

    18: {
        prepTime: "15 minutes",
        cookTime: "15 minutes",
        servings: "3",
        ingredients: [
            "Noodles - 200 g",
            "Boneless chicken - 200 g, thinly sliced",
            "Onion - 1, sliced",
            "Carrot - 1, julienned",
            "Capsicum - 1/2, sliced",
            "Cabbage - 1 cup, shredded",
            "Garlic - 4 cloves, chopped",
            "Soy sauce - 2 tablespoons",
            "Chilli sauce - 1 tablespoon",
            "Pepper powder - 1/2 teaspoon",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Boil noodles according to the packet instructions.",
            "Drain, rinse briefly and toss with a little oil.",
            "Heat oil in a wok or large pan.",
            "Add garlic and sauté briefly.",
            "Add sliced chicken and cook until fully done.",
            "Add onion, carrot, capsicum and cabbage.",
            "Stir-fry on high heat until the vegetables are slightly tender.",
            "Add soy sauce, chilli sauce, pepper and salt.",
            "Add cooked noodles and toss thoroughly.",
            "Serve hot."
        ],
        tips: "Cook noodles until just tender. Stir-fry on high heat to keep the vegetables crisp."
    },

    19: {
        prepTime: "15 minutes",
        cookTime: "20 minutes",
        servings: "3",
        ingredients: [
            "Cooked rice - 3 cups",
            "Boneless chicken - 200 g, chopped",
            "Eggs - 2",
            "Onion - 1, chopped",
            "Carrot - 1/2 cup, chopped",
            "Beans - 1/2 cup, chopped",
            "Garlic - 4 cloves",
            "Soy sauce - 2 tablespoons",
            "Pepper powder - 1 teaspoon",
            "Spring onion - 2 tablespoons",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Cook rice and allow it to cool completely.",
            "Heat oil in a wok and sauté garlic.",
            "Add chicken and cook until fully cooked.",
            "Move chicken to one side and scramble the eggs.",
            "Add onion, carrot and beans and stir-fry.",
            "Add cooked rice and mix well.",
            "Add soy sauce, pepper and salt.",
            "Toss on high heat until everything is evenly mixed.",
            "Garnish with spring onions and serve hot."
        ],
        tips: "Day-old refrigerated rice works well. Make sure chicken is fully cooked before mixing with the rice."
    },

    20: {
        prepTime: "20 minutes",
        cookTime: "25 minutes",
        servings: "3",
        ingredients: [
            "Dosa batter - 3 cups",
            "Boneless chicken - 250 g",
            "Onion - 1, chopped",
            "Tomato - 1, chopped",
            "Ginger-garlic paste - 1 tablespoon",
            "Chilli powder - 1 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Garam masala - 1/2 teaspoon",
            "Pepper powder - 1/2 teaspoon",
            "Curry leaves - 1 sprig",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Cook chicken with salt and a little water until tender.",
            "Shred or finely chop the cooked chicken.",
            "Heat oil in a pan and add curry leaves.",
            "Add onion and sauté until soft.",
            "Add ginger-garlic paste and tomato.",
            "Add chilli powder, coriander powder and garam masala.",
            "Add cooked chicken and pepper. Mix well until the filling is fairly dry.",
            "Heat a dosa tawa and spread a thick dosa.",
            "Place chicken filling over one half and fold the dosa.",
            "Cook both sides until golden and serve hot."
        ],
        tips: "Keep the chicken filling fairly dry so the dosa does not become soggy. Use medium heat to cook the dosa evenly."
    },

    21: {
        prepTime: "15 minutes",
        cookTime: "35 minutes",
        servings: "4",
        ingredients: [
            "Chicken - 500 g",
            "Onion - 2, chopped",
            "Tomato - 2, chopped",
            "Ginger-garlic paste - 2 tablespoons",
            "Chilli powder - 1 1/2 teaspoons",
            "Coriander powder - 2 teaspoons",
            "Turmeric powder - 1/4 teaspoon",
            "Garam masala - 1 teaspoon",
            "Coconut milk - 1/2 cup",
            "Fennel seeds - 1/2 teaspoon",
            "Curry leaves - 1 sprig",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Heat oil in a pan and add fennel seeds.",
            "Add curry leaves and chopped onions.",
            "Sauté until onions turn golden.",
            "Add ginger-garlic paste and cook until fragrant.",
            "Add tomatoes and cook until soft.",
            "Add chilli powder, coriander powder and turmeric.",
            "Add chicken and salt. Mix until coated with masala.",
            "Add water, cover and cook until chicken is tender.",
            "Add garam masala and coconut milk.",
            "Simmer gently for 3 to 4 minutes and serve."
        ],
        tips: "Use freshly ground spices for a richer flavour. Do not boil vigorously after adding coconut milk."
    },

    22: {
        prepTime: "15 minutes",
        cookTime: "35 minutes",
        servings: "4",
        ingredients: [
            "Chicken with bones - 300 g",
            "Onion - 1, sliced",
            "Tomato - 1, chopped",
            "Ginger - 1 inch",
            "Garlic - 5 cloves",
            "Black pepper - 1 teaspoon",
            "Cumin seeds - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Coriander leaves - 2 tablespoons",
            "Curry leaves - 1 sprig",
            "Water - 5 cups",
            "Salt - to taste"
        ],
        steps: [
            "Wash chicken thoroughly.",
            "Crush ginger, garlic, pepper and cumin coarsely.",
            "Add chicken, onion, tomato, crushed spices and turmeric to a pot.",
            "Pour in water and add salt.",
            "Bring to a boil and remove any foam from the surface.",
            "Cover and simmer until chicken is fully cooked.",
            "Remove chicken pieces and shred the meat if desired.",
            "Return the meat to the soup.",
            "Garnish with coriander and curry leaves.",
            "Serve hot."
        ],
        tips: "Bone-in chicken gives a more flavourful broth. Simmer gently rather than boiling rapidly."
    },

    23: {
        prepTime: "20 minutes",
        cookTime: "45-60 minutes",
        servings: "4",
        ingredients: [
            "Whole chicken - 1 (about 1 kg)",
            "Thick curd - 1/2 cup",
            "Ginger-garlic paste - 2 tablespoons",
            "Chilli powder - 2 teaspoons",
            "Kashmiri chilli powder - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Garam masala - 1 teaspoon",
            "Lemon juice - 2 tablespoons",
            "Pepper powder - 1/2 teaspoon",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean the chicken and make a few deep cuts in the thick parts.",
            "Mix curd, ginger-garlic paste, chilli powders, turmeric, garam masala, lemon juice, oil and salt.",
            "Rub the marinade all over the chicken and inside the cuts.",
            "Cover and refrigerate for at least 2 hours.",
            "Preheat the grill or oven to 200°C.",
            "Place chicken on a grill rack with a tray underneath.",
            "Cook, turning occasionally and brushing with marinade or oil.",
            "Continue until the thickest part reaches a safe internal temperature of 74°C.",
            "Rest for 10 minutes before carving and serving."
        ],
        tips: "Marinating overnight gives better flavour. Cooking time depends on chicken size and equipment; use a food thermometer to confirm doneness."
    },

    24: {
        prepTime: "20 minutes",
        cookTime: "40-50 minutes",
        servings: "4",
        ingredients: [
            "Whole chicken - 1 (about 1 kg)",
            "Thick curd - 1/2 cup",
            "Ginger-garlic paste - 2 tablespoons",
            "Tandoori masala - 2 tablespoons",
            "Kashmiri chilli powder - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Lemon juice - 2 tablespoons",
            "Kasuri methi - 1 teaspoon",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean the chicken and make deep cuts in the thick portions.",
            "Mix curd, tandoori masala, ginger-garlic paste, chilli powder, turmeric, lemon juice and salt.",
            "Coat the chicken thoroughly with the marinade.",
            "Refrigerate for at least 2 hours.",
            "Preheat the oven to 200°C.",
            "Place chicken on a rack over a baking tray.",
            "Roast, turning as needed, until the chicken is cooked through.",
            "Brush with oil during cooking for a better finish.",
            "Check that the thickest part reaches 74°C internally.",
            "Rest before serving with onion rings and lemon."
        ],
        tips: "Use Kashmiri chilli powder for a deep red colour without excessive heat. Do not rely on colour alone to check doneness."
    },

    25: {
        prepTime: "15 minutes",
        cookTime: "30 minutes",
        servings: "4",
        ingredients: [
            "Chicken - 500 g",
            "Onion - 2, sliced",
            "Ginger-garlic paste - 1 tablespoon",
            "Black pepper powder - 2 teaspoons",
            "Coriander powder - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Garam masala - 1/2 teaspoon",
            "Fennel seeds - 1/2 teaspoon",
            "Curry leaves - 2 sprigs",
            "Green chillies - 2",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Heat oil in a pan and add fennel seeds.",
            "Add curry leaves and green chillies.",
            "Add onions and sauté until golden.",
            "Add ginger-garlic paste and cook until fragrant.",
            "Add chicken, turmeric, coriander powder and salt.",
            "Mix well and cook for 5 minutes.",
            "Add a little water, cover and cook until chicken is tender.",
            "Add pepper powder and garam masala.",
            "Cook uncovered until the masala thickens.",
            "Serve hot with rice or parotta."
        ],
        tips: "Freshly crushed black pepper gives the best flavour. Adjust pepper according to your preferred spice level."
    },

    26: {
        prepTime: "20 minutes",
        cookTime: "50 minutes",
        servings: "5",
        ingredients: [
            "Nattu kozhi (country chicken) - 750 g",
            "Small onions - 15",
            "Tomato - 2",
            "Ginger-garlic paste - 2 tablespoons",
            "Chilli powder - 1 1/2 teaspoons",
            "Coriander powder - 2 tablespoons",
            "Turmeric powder - 1/4 teaspoon",
            "Pepper powder - 1 teaspoon",
            "Fennel seeds - 1 teaspoon",
            "Cinnamon - 1 small piece",
            "Curry leaves - 2 sprigs",
            "Grated coconut - 1/2 cup",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean the country chicken and cut into medium-sized pieces.",
            "Grind coconut with a little water into a smooth paste.",
            "Heat oil in a pressure cooker and add cinnamon and fennel seeds.",
            "Add curry leaves and small onions. Sauté until golden.",
            "Add ginger-garlic paste and cook until fragrant.",
            "Add tomatoes and cook until soft.",
            "Add chilli powder, coriander powder, turmeric and salt.",
            "Add chicken and mix until coated with masala.",
            "Add water, close the cooker and cook until the country chicken becomes tender.",
            "Release pressure safely and check that the chicken is cooked.",
            "Add coconut paste and pepper powder.",
            "Simmer until the gravy reaches the desired thickness."
        ],
        tips: "Country chicken usually needs longer cooking than broiler chicken. Adjust pressure-cooking time according to the bird's size and tenderness."
    },

    27: {
        prepTime: "15 minutes",
        cookTime: "25 minutes",
        servings: "3",
        ingredients: [
            "Ready-made parottas - 6",
            "Boneless chicken - 250 g",
            "Onion - 1, chopped",
            "Tomato - 1, chopped",
            "Ginger-garlic paste - 1 tablespoon",
            "Chilli powder - 1 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Garam masala - 1/2 teaspoon",
            "Curry leaves - 1 sprig",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Cook parottas on a tawa until golden and keep warm.",
            "Cut chicken into small pieces.",
            "Heat oil in a pan and add curry leaves.",
            "Add onion and sauté until soft.",
            "Add ginger-garlic paste and tomato.",
            "Add chilli powder, coriander powder, garam masala and salt.",
            "Add chicken and mix well.",
            "Add a little water, cover and cook until chicken is fully cooked.",
            "Simmer until the gravy thickens.",
            "Serve hot chicken gravy with parottas."
        ],
        tips: "Keep the gravy thick enough to coat the parotta. Warm the parottas just before serving."
    },

    28: {
        prepTime: "15 minutes",
        cookTime: "20 minutes",
        servings: "3",
        ingredients: [
            "Parottas - 5",
            "Eggs - 2",
            "Cooked chicken pieces - 1 cup",
            "Onion - 1, chopped",
            "Tomato - 1, chopped",
            "Green chillies - 2",
            "Ginger-garlic paste - 1 teaspoon",
            "Chilli powder - 1/2 teaspoon",
            "Garam masala - 1/2 teaspoon",
            "Curry leaves - 1 sprig",
            "Salna or chicken gravy - 1/2 cup",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Tear parottas into small pieces or chop them.",
            "Heat oil on a large tawa.",
            "Add curry leaves, green chillies and onion.",
            "Add ginger-garlic paste and tomato. Cook until soft.",
            "Add chilli powder, garam masala and salt.",
            "Add eggs and scramble until cooked.",
            "Add cooked chicken pieces and mix.",
            "Add chopped parotta and chicken gravy.",
            "Chop and toss everything together on the tawa.",
            "Cook until well combined and serve hot."
        ],
        tips: "Use freshly cooked, soft parottas. Add gravy gradually so the kothu parotta stays moist without becoming soggy."
    },

    29: {
        prepTime: "15 minutes",
        cookTime: "15 minutes",
        servings: "3",
        ingredients: [
            "Fish slices - 500 g",
            "Chilli powder - 1 1/2 teaspoons",
            "Turmeric powder - 1/4 teaspoon",
            "Pepper powder - 1/2 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Ginger-garlic paste - 1 teaspoon",
            "Lemon juice - 1 tablespoon",
            "Rice flour - 1 tablespoon",
            "Salt - to taste",
            "Oil - for shallow frying"
        ],
        steps: [
            "Clean fish slices and pat dry.",
            "Mix chilli powder, turmeric, pepper, coriander powder and salt.",
            "Add ginger-garlic paste, lemon juice and rice flour.",
            "Add a little water to make a thick paste.",
            "Coat fish slices evenly with the masala.",
            "Marinate for 20 to 30 minutes.",
            "Heat oil in a flat pan.",
            "Place fish slices carefully and fry on medium heat.",
            "Turn gently and cook the other side until done.",
            "Drain excess oil and serve with lemon wedges."
        ],
        tips: "Choose firm fish suitable for frying. Avoid turning the slices too often because they can break."
    },

    30: {
        prepTime: "20 minutes",
        cookTime: "30 minutes",
        servings: "4",
        ingredients: [
            "Fish pieces - 500 g",
            "Tamarind - small lemon-sized ball",
            "Small onions - 12",
            "Tomato - 2",
            "Garlic - 8 cloves",
            "Chilli powder - 1 1/2 teaspoons",
            "Coriander powder - 2 tablespoons",
            "Turmeric powder - 1/4 teaspoon",
            "Fenugreek seeds - 1/4 teaspoon",
            "Mustard seeds - 1/2 teaspoon",
            "Curry leaves - 2 sprigs",
            "Sesame oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Soak tamarind in warm water and extract the juice.",
            "Clean the fish pieces and keep aside.",
            "Heat sesame oil in a clay pot or pan.",
            "Add mustard seeds and fenugreek seeds.",
            "Add curry leaves, garlic and small onions.",
            "Sauté until onions become soft.",
            "Add tomatoes and cook until mushy.",
            "Add chilli powder, coriander powder, turmeric and salt.",
            "Pour in tamarind extract and bring to a boil.",
            "Simmer until the gravy thickens slightly.",
            "Add fish pieces and cook gently until fully cooked.",
            "Switch off and rest briefly before serving."
        ],
        tips: "Use sesame oil and a clay pot for traditional flavour. Once fish is added, avoid stirring vigorously to prevent it from breaking."
    },

    31: {
        prepTime: "25 minutes",
        cookTime: "60 minutes",
        servings: "5",
        ingredients: [
            "Basmati rice - 2 cups",
            "Mutton - 500 g",
            "Onion - 2, sliced",
            "Tomato - 2, chopped",
            "Curd - 1/2 cup",
            "Ginger-garlic paste - 2 tablespoons",
            "Chilli powder - 1 teaspoon",
            "Biryani masala - 2 tablespoons",
            "Mint leaves - 1/2 cup",
            "Coriander leaves - 1/2 cup",
            "Green chillies - 3",
            "Cinnamon - 1 piece",
            "Cloves - 4",
            "Cardamom - 3",
            "Oil and ghee - 4 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Wash and soak basmati rice for 20 minutes.",
            "Marinate mutton with curd, ginger-garlic paste, chilli powder and salt.",
            "Heat oil and ghee in a pressure cooker.",
            "Add cinnamon, cloves and cardamom.",
            "Add onions and fry until golden.",
            "Add green chillies, tomatoes, mint and coriander leaves.",
            "Add marinated mutton and biryani masala.",
            "Cook for a few minutes, then add water.",
            "Pressure cook until mutton is tender.",
            "Add drained rice and the required amount of hot water.",
            "Cook until the rice is done and the liquid is absorbed.",
            "Rest for 10 minutes, fluff gently and serve."
        ],
        tips: "Mutton needs to become tender before the rice is cooked. Adjust the water according to the liquid remaining after pressure cooking."
    },

    32: {
        prepTime: "15 minutes",
        cookTime: "35 minutes",
        servings: "4",
        ingredients: [
            "Boneless mutton - 500 g",
            "Small onions - 15",
            "Ginger-garlic paste - 1 tablespoon",
            "Chilli powder - 1 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Pepper powder - 1 1/2 teaspoons",
            "Turmeric powder - 1/4 teaspoon",
            "Fennel seeds - 1 teaspoon",
            "Curry leaves - 2 sprigs",
            "Coconut pieces - 1/4 cup",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean mutton and cut into small pieces.",
            "Pressure cook with turmeric, salt and a little water until tender.",
            "Heat oil in a pan and add fennel seeds.",
            "Add curry leaves and small onions.",
            "Sauté until onions turn golden.",
            "Add ginger-garlic paste and cook briefly.",
            "Add chilli powder and coriander powder.",
            "Add cooked mutton and a little cooking liquid.",
            "Cook until the masala coats the meat.",
            "Add pepper powder and coconut pieces.",
            "Roast until the mixture becomes fairly dry and serve."
        ],
        tips: "Cook mutton until tender before roasting. Freshly crushed pepper gives the dish its signature flavour."
    },

    33: {
        prepTime: "20 minutes",
        cookTime: "50 minutes",
        servings: "4",
        ingredients: [
            "Mutton - 500 g",
            "Onion - 2, chopped",
            "Tomato - 2, chopped",
            "Ginger-garlic paste - 2 tablespoons",
            "Chilli powder - 1 1/2 teaspoons",
            "Coriander powder - 2 tablespoons",
            "Turmeric powder - 1/4 teaspoon",
            "Garam masala - 1 teaspoon",
            "Coconut paste - 1/2 cup",
            "Fennel seeds - 1 teaspoon",
            "Cinnamon - 1 small piece",
            "Curry leaves - 2 sprigs",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean mutton and keep aside.",
            "Heat oil in a pressure cooker and add cinnamon and fennel seeds.",
            "Add curry leaves and chopped onions.",
            "Sauté until onions become golden.",
            "Add ginger-garlic paste and cook until fragrant.",
            "Add tomatoes and cook until soft.",
            "Add chilli powder, coriander powder, turmeric and salt.",
            "Add mutton and mix well.",
            "Add water and pressure cook until tender.",
            "Release pressure safely and add coconut paste.",
            "Simmer until the gravy thickens.",
            "Add garam masala and serve hot."
        ],
        tips: "Use freshly ground coconut paste for a rich gravy. Cooking time depends on the cut and age of the mutton."
    },

    34: {
        prepTime: "20 minutes",
        cookTime: "25 minutes",
        servings: "3",
        ingredients: [
            "Dosa batter - 3 cups",
            "Cooked minced mutton - 1 1/2 cups",
            "Onion - 1, chopped",
            "Tomato - 1, chopped",
            "Ginger-garlic paste - 1 teaspoon",
            "Chilli powder - 1 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Pepper powder - 1/2 teaspoon",
            "Garam masala - 1/2 teaspoon",
            "Curry leaves - 1 sprig",
            "Oil - 2 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Cook minced mutton with salt and water until tender.",
            "Heat oil in a pan and add curry leaves.",
            "Add onion and sauté until soft.",
            "Add ginger-garlic paste and tomato.",
            "Add chilli powder, coriander powder and garam masala.",
            "Add cooked minced mutton and pepper powder.",
            "Cook until the filling becomes fairly dry.",
            "Heat a dosa tawa and spread a thick dosa.",
            "Place mutton filling on one half and fold.",
            "Cook both sides until golden and serve hot."
        ],
        tips: "Use finely minced, well-cooked mutton for an even filling. Keep the filling dry enough to stay inside the dosa."
    },

    35: {
        prepTime: "15 minutes",
        cookTime: "40 minutes",
        servings: "4",
        ingredients: [
            "Mutton - 500 g",
            "Onion - 2, sliced",
            "Ginger-garlic paste - 1 tablespoon",
            "Black pepper powder - 2 teaspoons",
            "Chilli powder - 1/2 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Fennel seeds - 1 teaspoon",
            "Curry leaves - 2 sprigs",
            "Garam masala - 1/2 teaspoon",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean mutton and cut into small pieces.",
            "Pressure cook with turmeric, salt and a little water until tender.",
            "Heat oil in a pan and add fennel seeds.",
            "Add curry leaves and sliced onions.",
            "Sauté until onions turn golden.",
            "Add ginger-garlic paste and cook briefly.",
            "Add chilli powder and coriander powder.",
            "Add cooked mutton and mix well.",
            "Add pepper powder and garam masala.",
            "Roast on medium-low heat until the masala coats the meat.",
            "Serve hot with rice or parotta."
        ],
        tips: "Use freshly crushed black pepper and roast slowly for a deeper flavour. Do not discard all the mutton cooking liquid; add a little if needed."
    },

    36: {
        prepTime: "25 minutes",
        cookTime: "40 minutes",
        servings: "4",
        ingredients: [
            "Botti (cleaned goat tripe) - 500 g",
            "Onion - 2, chopped",
            "Tomato - 2, chopped",
            "Ginger-garlic paste - 1 tablespoon",
            "Chilli powder - 1 teaspoon",
            "Coriander powder - 1 tablespoon",
            "Turmeric powder - 1/2 teaspoon",
            "Pepper powder - 1 teaspoon",
            "Fennel seeds - 1 teaspoon",
            "Curry leaves - 2 sprigs",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean the tripe thoroughly and cut into small pieces.",
            "Pressure cook with turmeric, salt and enough water until completely tender.",
            "Heat oil in a pan and add fennel seeds.",
            "Add curry leaves and onion.",
            "Sauté until the onion becomes golden.",
            "Add ginger-garlic paste and tomato.",
            "Add chilli powder and coriander powder.",
            "Add the cooked tripe and mix well.",
            "Add pepper powder and a little cooking liquid.",
            "Cook until the masala coats the tripe and excess moisture evaporates.",
            "Serve hot."
        ],
        tips: "Buy properly cleaned tripe and clean it thoroughly before cooking. Cooking time varies; make sure it is completely tender before frying."
    },

    37: {
        prepTime: "15 minutes",
        cookTime: "15 minutes",
        servings: "3",
        ingredients: [
            "Cleaned prawns - 500 g",
            "Onion - 1, sliced",
            "Ginger-garlic paste - 1 tablespoon",
            "Chilli powder - 1 teaspoon",
            "Turmeric powder - 1/4 teaspoon",
            "Pepper powder - 1/2 teaspoon",
            "Coriander powder - 1 teaspoon",
            "Lemon juice - 1 tablespoon",
            "Curry leaves - 1 sprig",
            "Fennel seeds - 1/2 teaspoon",
            "Oil - 3 tablespoons",
            "Salt - to taste"
        ],
        steps: [
            "Clean and devein prawns thoroughly.",
            "Mix prawns with chilli powder, turmeric, pepper, coriander powder, lemon juice and salt.",
            "Marinate for 15 minutes.",
            "Heat oil in a pan and add fennel seeds.",
            "Add curry leaves and onion.",
            "Sauté until onion becomes soft.",
            "Add ginger-garlic paste and cook briefly.",
            "Add marinated prawns and mix.",
            "Cook until prawns turn opaque and are fully cooked.",
            "Roast briefly until the masala coats the prawns.",
            "Serve hot."
        ],
      
      tips: "Do not overcook prawns because they become rubbery. Cook just until opaque and firm."
    },

    // SWEETS

    38: {
        prepTime: "20 minutes",
        cookTime: "30 minutes",
        servings: "10 pieces",
        ingredients: [
            "Maida - 2 cups",
            "Ghee - 1/4 cup",
            "Curd - 2 tablespoons",
            "Baking soda - 1 pinch",
            "Sugar - 1 1/2 cups",
            "Water - 3/4 cup",
            "Cardamom powder - 1/4 teaspoon",
            "Lemon juice - 1 teaspoon",
            "Oil - for frying"
        ],
        steps: [
            "Mix maida, ghee, curd and baking soda in a bowl.",
            "Add a little water and gently combine into a soft dough.",
            "Rest the dough for 20 minutes.",
            "Mix sugar and water in a pan and boil until a sticky syrup forms.",
            "Add cardamom powder and lemon juice to the syrup.",
            "Divide the dough into small portions and shape into discs.",
            "Make a small indentation in the centre of each disc.",
            "Heat oil and fry the badusha on low heat until cooked and golden.",
            "Drain briefly and place the warm badusha in the sugar syrup.",
            "Soak for a few minutes and remove."
        ],
        tips: "Do not knead the dough too much. Fry on low heat so the inside cooks properly without browning too quickly."
    },

    39: {
        prepTime: "10 minutes",
        cookTime: "20 minutes",
        servings: "4",
        ingredients: [
            "Bread slices - 8",
            "Milk - 2 cups",
            "Sugar - 1/2 cup",
            "Ghee - 4 tablespoons",
            "Cashews - 10",
            "Raisins - 10",
            "Cardamom powder - 1/4 teaspoon",
            "Water - 1/4 cup"
        ],
        steps: [
            "Remove the edges of the bread and cut into small pieces.",
            "Heat ghee in a pan and fry cashews and raisins. Keep aside.",
            "Add bread pieces to the same pan.",
            "Roast until golden brown.",
            "Add milk and cook until the bread becomes soft.",
            "Add sugar and mix well.",
            "Cook until the mixture thickens.",
            "Add cardamom powder, cashews and raisins.",
            "Mix well and serve warm."
        ],
        tips: "Use slightly dry bread for a richer texture. Stir continuously after adding milk to prevent sticking."
    },

    40: {
        prepTime: "15 minutes",
        cookTime: "30 minutes",
        servings: "12 pieces",
        ingredients: [
            "Gulab jamun mix - 200 g",
            "Milk - as required for dough",
            "Sugar - 2 cups",
            "Water - 2 cups",
            "Cardamom powder - 1/4 teaspoon",
            "Rose water - 1 teaspoon (optional)",
            "Oil or ghee - for frying"
        ],
        steps: [
            "Mix gulab jamun powder with milk as directed on the packet.",
            "Prepare a soft, smooth dough without over-kneading.",
            "Cover and rest for 5 minutes.",
            "Mix sugar and water in a pan and heat until the sugar dissolves.",
            "Add cardamom powder and rose water.",
            "Keep the syrup warm.",
            "Shape the dough into small, smooth balls without cracks.",
            "Heat oil or ghee on low heat.",
            "Fry the balls slowly, turning gently until evenly golden brown.",
            "Drain and place them in warm sugar syrup.",
            "Soak for at least 1 to 2 hours before serving."
        ],
        tips: "Make smooth balls without cracks. Fry slowly on low heat so the centre cooks properly."
    },

    41: {
        prepTime: "10 minutes",
        cookTime: "20 minutes",
        servings: "12 pieces",
        ingredients: [
            "Roasted peanuts - 2 cups",
            "Jaggery - 1 cup",
            "Water - 1/4 cup",
            "Cardamom powder - 1/4 teaspoon",
            "Ghee - 1 teaspoon"
        ],
        steps: [
            "Remove the peanut skins and keep the peanuts ready.",
            "Grease a plate or tray with ghee.",
            "Add jaggery and water to a heavy-bottomed pan.",
            "Heat until the jaggery dissolves completely.",
            "Strain the syrup to remove impurities if needed.",
            "Boil the syrup until it reaches hard-ball stage.",
            "Add cardamom powder and peanuts.",
            "Mix quickly until all peanuts are coated.",
            "Transfer immediately to the greased tray.",
            "Flatten carefully with a greased spatula.",
            "Cut into pieces while still slightly warm and allow to cool."
        ],
        tips: "The jaggery syrup must reach the correct hard-ball stage for a crunchy texture. Work quickly once the peanuts are added."
    },

    42: {
        prepTime: "20 minutes",
        cookTime: "30 minutes",
        servings: "12 laddus",
        ingredients: [
            "Besan flour - 1 cup",
            "Sugar - 1 1/2 cups",
            "Water - 3/4 cup",
            "Ghee - 2 tablespoons",
            "Cashews - 10",
            "Raisins - 10",
            "Cardamom powder - 1/4 teaspoon",
            "Orange food colour - a small pinch (optional)",
            "Oil - for frying"
        ],
        steps: [
            "Mix besan with enough water to make a smooth, pourable batter.",
            "Heat oil in a deep pan.",
            "Pour the batter through a perforated ladle to make small boondi.",
            "Fry briefly without making the boondi too crispy.",
            "Drain and keep aside.",
            "Boil sugar and water until a slightly sticky syrup forms.",
            "Add cardamom powder and optional food colour.",
            "Add the boondi to the warm syrup and mix.",
            "Fry cashews and raisins in ghee and add them.",
            "Allow the mixture to cool until comfortable to handle.",
            "Shape into small laddus."
        ],
        tips: "The boondi should be soft, not hard or crunchy. Shape the laddus while the mixture is still slightly warm."
    },

    43: {
        prepTime: "5 minutes",
        cookTime: "20 minutes",
        servings: "12 pieces",
        ingredients: [
            "Besan flour - 1 cup",
            "Sugar - 1 1/2 cups",
            "Ghee - 1 cup",
            "Water - 1/2 cup",
            "Cardamom powder - 1/4 teaspoon"
        ],
        steps: [
            "Sieve the besan flour to remove lumps.",
            "Heat a little ghee in a heavy-bottomed pan.",
            "Add besan and roast gently until aromatic.",
            "In another pan, heat sugar and water until the syrup becomes sticky.",
            "Add the sugar syrup to the roasted besan carefully.",
            "Stir continuously over low heat.",
            "Add warm ghee gradually while stirring.",
            "Continue cooking until the mixture becomes thick and starts leaving the sides.",
            "Add cardamom powder and mix.",
            "Pour into a greased tray and level the surface.",
            "Allow to cool slightly and cut into pieces."
        ],
        tips: "Add warm ghee gradually and stir continuously. Avoid overheating the besan, as it can become bitter."
    },

    44: {
        prepTime: "20 minutes",
        cookTime: "25 minutes",
        servings: "12 pieces",
        ingredients: [
            "Full-fat milk - 2 litres",
            "Lemon juice - 3 tablespoons",
            "Water - 4 cups (for syrup)",
            "Sugar - 2 cups",
            "Cardamom powder - 1/4 teaspoon"
        ],
        steps: [
            "Boil milk in a heavy-bottomed vessel.",
            "Reduce the heat and slowly add lemon juice while stirring.",
            "Continue until the milk separates into curds and whey.",
            "Strain through a clean muslin cloth.",
            "Rinse the chenna with water to remove the lemon flavour.",
            "Hang the cloth for 30 minutes to drain excess water.",
            "Knead the chenna until smooth and soft.",
            "Divide and shape into small smooth balls.",
            "Boil sugar and water in a wide pot.",
            "Add the balls carefully to the boiling syrup.",
            "Cover and cook for 15 to 18 minutes until they expand.",
            "Cool in the syrup and serve chilled."
        ],
        tips: "Do not leave too much moisture in the chenna. Knead until smooth to avoid cracks in the rasgulla."
    },

    45: {
        prepTime: "8 hours soaking",
        cookTime: "45 minutes",
        servings: "8",
        ingredients: [
            "Whole wheat - 1 cup",
            "Sugar - 2 cups",
            "Ghee - 1 cup",
            "Water - 4 cups",
            "Cardamom powder - 1/4 teaspoon",
            "Cashews - 10"
        ],
        steps: [
            "Wash and soak whole wheat for 8 hours or overnight.",
            "Grind the soaked wheat with water into a smooth paste.",
            "Strain through a cloth to extract the wheat milk.",
            "Allow the extract to rest until the starch settles.",
            "Carefully discard excess clear water from the top.",
            "Heat sugar and water in a heavy-bottomed pan.",
            "Add the wheat extract and stir continuously.",
            "Cook on low heat until the mixture begins to thicken.",
            "Add ghee gradually while stirring.",
            "Continue cooking until glossy and thick.",
            "Add cardamom powder and fried cashews.",
            "Pour into a greased tray and allow to set."
        ],
        tips: "Allow enough time for the wheat starch to settle. Stir continuously to prevent lumps and sticking."
    },

    // BEVERAGES

    46: {
        prepTime: "5 minutes",
        cookTime: "0 minutes",
        servings: "2",
        ingredients: [
            "Apples - 2 medium",
            "Chilled water - 1 cup",
            "Sugar or honey - 1 tablespoon (optional)",
            "Lemon juice - 1 teaspoon",
            "Ice cubes - as needed"
        ],
        steps: [
            "Wash and cut the apples into small pieces.",
            "Remove the seeds and core.",
            "Add apple pieces and chilled water to a blender.",
            "Add sugar or honey if desired.",
            "Blend until smooth.",
            "Strain if you prefer a clear juice.",
            "Add lemon juice and mix.",
            "Serve immediately with ice cubes."
        ],
        tips: "Choose sweet, fresh apples. Lemon juice helps reduce browning and adds freshness."
    },

    47: {
        prepTime: "10 minutes",
        cookTime: "0 minutes",
        servings: "2",
        ingredients: [
            "Oranges - 4",
            "Sugar or honey - 1 tablespoon (optional)",
            "Black salt - a pinch",
            "Ice cubes - as needed"
        ],
        steps: [
            "Wash the oranges thoroughly.",
            "Cut each orange in half.",
            "Squeeze out the juice using a citrus juicer.",
            "Remove seeds if necessary.",
            "Add sugar or honey if the oranges are sour.",
            "Add a pinch of black salt and mix.",
            "Pour into glasses.",
            "Serve fresh with ice cubes."
        ],
        tips: "Use fresh, ripe oranges. Avoid crushing the white pith because it can make the juice bitter."
    },

    48: {
        prepTime: "10 minutes",
        cookTime: "0 minutes",
        servings: "2",
        ingredients: [
            "Pomegranate - 2 large",
            "Chilled water - 1/2 cup",
            "Sugar or honey - 1 tablespoon (optional)",
            "Lemon juice - 1 teaspoon",
            "Ice cubes - as needed"
        ],
        steps: [
            "Cut the pomegranates and remove the seeds.",
            "Add seeds to a blender.",
            "Pulse briefly with a little water.",
            "Strain through a fine sieve to separate the juice from seeds.",
            "Add lemon juice and optional sugar or honey.",
            "Mix well.",
            "Pour into glasses and serve chilled."
        ],
        tips: "Pulse gently rather than blending for too long, as crushing the seeds can make the juice bitter."
    },

    49: {
        prepTime: "10 minutes",
        cookTime: "0 minutes",
        servings: "2",
        ingredients: [
            "Seedless grapes - 2 cups",
            "Chilled water - 1/2 cup",
            "Sugar - 1 tablespoon (optional)",
            "Lemon juice - 1 teaspoon",
            "Ice cubes - as needed"
        ],
        steps: [
            "Wash grapes thoroughly and remove the stems.",
            "Add grapes and chilled water to a blender.",
            "Blend until smooth.",
            "Strain to remove skins and pulp if desired.",
            "Add sugar if needed.",
            "Add lemon juice and mix.",
            "Pour into glasses and serve chilled."
        ],
        tips: "Use ripe, sweet grapes for the best flavour. Reduce or skip sugar if the grapes are naturally sweet."
    },

    50: {
        prepTime: "10 minutes",
        cookTime: "15 minutes",
        servings: "2",
        ingredients: [
            "Milk - 2 cups",
            "Almonds - 15",
            "Sugar - 2 tablespoons",
            "Cardamom powder - 1/4 teaspoon",
            "Saffron strands - a few",
            "Pistachios - 1 tablespoon, chopped"
        ],
        steps: [
            "Soak almonds in hot water for 15 minutes.",
            "Remove the almond skins.",
            "Grind almonds with a little milk into a smooth paste.",
            "Boil milk in a saucepan.",
            "Add the almond paste and stir well.",
            "Add sugar and cardamom powder.",
            "Simmer for 5 to 7 minutes while stirring.",
            "Add saffron strands and chopped pistachios.",
            "Serve warm or chilled."
        ],
        tips: "Grind almonds smoothly for a creamy texture. Stir regularly so the milk does not stick to the bottom."
    },

    51: {
        prepTime: "5 minutes",
        cookTime: "5 minutes",
        servings: "2",
        ingredients: [
            "Chilled milk - 2 cups",
            "Rose syrup - 3 tablespoons",
            "Sugar - 1 tablespoon (optional)",
            "Ice cubes - as needed"
        ],
        steps: [
            "Pour chilled milk into a mixing jug.",
            "Add rose syrup.",
            "Add sugar if extra sweetness is needed.",
            "Whisk or stir until evenly mixed.",
            "Taste and adjust the rose syrup.",
            "Pour into glasses.",
            "Add ice cubes and serve chilled."
        ],
        tips: "Use good-quality rose syrup. Chill the milk well before mixing for a refreshing drink."
    },

    52: {
        prepTime: "5 minutes",
        cookTime: "0 minutes",
        servings: "2",
        ingredients: [
            "Lemons - 2",
            "Chilled water - 2 cups",
            "Sugar - 3 tablespoons",
            "Black salt - a pinch",
            "Mint leaves - a few",
            "Ice cubes - as needed"
        ],
        steps: [
            "Cut lemons in half and squeeze out the juice.",
            "Remove any seeds.",
            "Add chilled water to a jug.",
            "Add lemon juice and sugar.",
            "Stir until sugar dissolves.",
            "Add black salt and mint leaves.",
            "Mix well and taste.",
            "Pour into glasses and add ice cubes."
        ],
        tips: "Adjust sugar according to the sourness of the lemons. Add a little crushed mint for extra freshness."
    },

    53: {
        prepTime: "2 minutes",
        cookTime: "8 minutes",
        servings: "2",
        ingredients: [
            "Water - 1 cup",
            "Milk - 1 cup",
            "Tea powder - 2 teaspoons",
            "Sugar - 2 teaspoons",
            "Ginger - 1/2 inch, crushed (optional)",
            "Cardamom - 1 pod (optional)"
        ],
        steps: [
            "Add water to a saucepan.",
            "Add crushed ginger and cardamom if using.",
            "Bring the water to a boil.",
            "Add tea powder and simmer for 2 minutes.",
            "Add milk and sugar.",
            "Bring to a gentle boil.",
            "Simmer for another 2 to 3 minutes.",
            "Strain into cups and serve hot."
        ],
        tips: "Adjust the tea powder and simmering time for your preferred strength. Avoid boiling over after adding milk."
    },

    54: {
        prepTime: "2 minutes",
        cookTime: "5 minutes",
        servings: "2",
        ingredients: [
            "Water - 1 cup",
            "Milk - 1 cup",
            "Instant coffee powder - 2 teaspoons",
            "Sugar - 2 teaspoons"
        ],
        steps: [
            "Boil water in a saucepan.",
            "Add instant coffee powder and stir.",
            "Add milk and sugar.",
            "Bring to a gentle boil.",
            "Simmer for 1 to 2 minutes.",
            "Pour between two cups carefully to create a little froth.",
            "Serve hot."
        ],
        tips: "Adjust coffee powder according to your preferred strength. Use freshly boiled milk for a richer taste."
    },

    55: {
        prepTime: "2 minutes",
        cookTime: "5 minutes",
        servings: "2",
        ingredients: [
            "Milk - 2 cups",
            "Horlicks powder - 4 tablespoons",
            "Sugar - 1 tablespoon (optional)"
        ],
        steps: [
            "Pour milk into a saucepan.",
            "Heat the milk until warm.",
            "Take a small amount of warm milk in a cup.",
            "Add Horlicks powder and mix into a smooth paste.",
            "Pour the paste back into the saucepan.",
            "Stir continuously until fully combined.",
            "Heat gently without allowing it to boil over.",
            "Add sugar if needed and serve warm."
        ],
        tips: "Mix the powder with a little warm milk first to avoid lumps. Follow the serving instructions on your Horlicks pack."
    },

    56: {
        prepTime: "5 minutes",
        cookTime: "0 minutes",
        servings: "2",
        ingredients: [
            "Oreo biscuits - 6",
            "Chilled milk - 2 cups",
            "Vanilla ice cream - 2 scoops",
            "Sugar - 1 tablespoon (optional)",
            "Chocolate syrup - 2 tablespoons",
            "Whipped cream - optional"
        ],
        steps: [
            "Break the Oreo biscuits into small pieces.",
            "Add biscuits, chilled milk and ice cream to a blender.",
            "Add sugar if desired.",
            "Blend until smooth and creamy.",
            "Drizzle chocolate syrup inside serving glasses.",
            "Pour the milkshake into the glasses.",
            "Top with whipped cream and crushed Oreo biscuits if desired.",
            "Serve immediately."
        ],
        tips: "Use chilled milk and ice cream for a thick milkshake. Blend briefly if you want small biscuit pieces for texture."
    },

    57: {
        prepTime: "2 minutes",
        cookTime: "8 minutes",
        servings: "2",
        ingredients: [
            "Milk - 2 cups",
            "Cocoa powder - 2 tablespoons",
            "Dark chocolate - 40 g",
            "Sugar - 2 tablespoons",
            "Vanilla essence - 1/4 teaspoon",
            "Whipped cream - optional"
        ],
        steps: [
            "Take cocoa powder and sugar in a small saucepan.",
            "Add a little milk and whisk into a smooth paste.",
            "Pour in the remaining milk.",
            "Heat gently while stirring.",
            "Add chopped dark chocolate.",
            "Stir until the chocolate melts completely.",
            "Add vanilla essence.",
            "Pour into cups and top with whipped cream if desired.",
            "Serve hot."
        ],
        tips: "Use good-quality dark chocolate for a rich taste. Heat gently and avoid boiling the milk rapidly."
    },

    58: {
        prepTime: "5 minutes",
        cookTime: "5 minutes",
        servings: "1",
        ingredients: [
            "Freshly brewed espresso - 1 shot (30 ml)",
            "Milk - 150 ml",
            "Sugar - optional"
        ],
        steps: [
            "Prepare one shot of espresso using a coffee machine.",
            "Pour cold milk into a steaming jug.",
            "Steam the milk until hot and create a smooth layer of microfoam.",
            "Tap the jug gently to remove large bubbles.",
            "Swirl the milk until the foam looks glossy.",
            "Pour the steamed milk over the espresso.",
            "Finish with a small layer of foam.",
            "Serve immediately."
        ],
        tips: "Use freshly brewed espresso and properly steamed milk. The milk should be creamy with fine bubbles, not large airy bubbles."
    },

    59: {
        prepTime: "5 minutes",
        cookTime: "5 minutes",
        servings: "1",
        ingredients: [
            "Freshly brewed espresso - 1 shot (30 ml)",
            "Milk - 150 ml",
            "Dark chocolate - 20 g",
            "Cocoa powder - 1 teaspoon",
            "Sugar - 1 teaspoon (optional)",
            "Whipped cream - optional"
        ],
        steps: [
            "Prepare one shot of espresso.",
            "Add chopped dark chocolate to a cup.",
            "Pour the hot espresso over the chocolate.",
            "Stir until the chocolate melts.",
            "Heat and steam the milk until creamy.",
            "Pour the steamed milk into the chocolate coffee mixture.",
            "Stir gently to combine.",
            "Top with cocoa powder or whipped cream if desired.",
            "Serve hot."
        ],
        tips: "Use good-quality dark chocolate for a balanced mocha flavour. Adjust the sweetness to your taste."
    }


};

// Attach recipe details to the main recipes array
recipes.forEach((recipe) => {
    const details = recipeDetails[recipe.id];

    if (details) {
        Object.assign(recipe, details);
    }
});

// Make recipes accessible to script.js
if (typeof window !== "undefined") {
    window.recipes = recipes;
}



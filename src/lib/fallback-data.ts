// Auto-generated & verified mirror of live WordPress WooCommerce store data
export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  regularPrice: number;
  formattedPrice: string;
  description: string;
  shortDescription: string;
  images: string[];
  primaryImage: string;
  categories: string[];
  categorySlugs?: string[];
  locationSlugs?: string[];
  isMealPlan: boolean;
  isVeg: boolean;
  attributes: any[];
  variations: any[];
}

export const FALLBACK_PRODUCTS: Product[] = [
  {
    "id": 5280,
    "name": "4 Days Meal",
    "slug": "4-days-meal",
    "price": 59.96,
    "regularPrice": 59.96,
    "formattedPrice": "$59.96",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/4-Days-meal.webp"
    ],
    "primaryImage": "/products/4-Days-meal.webp",
    "categories": [
      "Meal",
      "Tiffin"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 95,
            "name": "4 Day's Plan",
            "slug": "4-days-plan",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5281,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "4-days-plan"
          }
        ]
      },
      {
        "id": 5282,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "4-days-plan"
          }
        ]
      }
    ]
  },
  {
    "id": 5275,
    "name": "2 Days Meal",
    "slug": "2-days-meal",
    "price": 29.98,
    "regularPrice": 29.98,
    "formattedPrice": "$29.98",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/2-Days-meal.webp"
    ],
    "primaryImage": "/products/2-Days-meal.webp",
    "categories": [
      "Meal",
      "Tiffin"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 94,
            "name": "2 Day's Plan",
            "slug": "2-days-plan",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5276,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "2-days-plan"
          }
        ]
      },
      {
        "id": 5277,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "2-days-plan"
          }
        ]
      }
    ]
  },
  {
    "id": 5223,
    "name": "7 Days Meal",
    "slug": "7-days-meal",
    "price": 104.93,
    "regularPrice": 104.93,
    "formattedPrice": "$104.93",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/7-day-meal-plan.webp"
    ],
    "primaryImage": "/products/7-day-meal-plan.webp",
    "categories": [
      "Meal",
      "Tiffin"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 82,
            "name": "7 Day's Plan",
            "slug": "7-days-plan",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5225,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      },
      {
        "id": 5226,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      }
    ]
  },
  {
    "id": 5219,
    "name": "3 Days Meal",
    "slug": "3-days-meal",
    "price": 44.97,
    "regularPrice": 44.97,
    "formattedPrice": "$44.97",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/3-day-meal-plan.webp"
    ],
    "primaryImage": "/products/3-day-meal-plan.webp",
    "categories": [
      "Meal",
      "Tiffin"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 93,
            "name": "3 Day's Plan",
            "slug": "3-days-plan",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5254,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "3-days-plan"
          }
        ]
      },
      {
        "id": 5255,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "3-days-plan"
          }
        ]
      }
    ]
  },
  {
    "id": 5147,
    "name": "Tandoori Roti",
    "slug": "tandoori-roti",
    "price": 3.95,
    "regularPrice": 3.95,
    "formattedPrice": "$3.95",
    "description": "Traditional Indian whole wheat flatbread, freshly cooked and served warm. Soft, nutritious, and the perfect accompaniment to any meal.",
    "shortDescription": "Soft and freshly made whole wheat roti, cooked to perfection for a healthy and satisfying meal.",
    "images": [
      "/products/f145d6f6-a987-4fd0-a699-2d78a0667c35.webp"
    ],
    "primaryImage": "/products/f145d6f6-a987-4fd0-a699-2d78a0667c35.webp",
    "categories": [
      "Breads",
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5149,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5150,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5079,
    "name": "Shrimp Kadhai",
    "slug": "shrimp-kadhai",
    "price": 19.95,
    "regularPrice": 19.95,
    "formattedPrice": "$19.95",
    "description": "Shrimp tossed with onions &amp; peppers, kadhai masala and herbs.",
    "shortDescription": "Shrimp tossed with onions &amp; peppers, kadhai masala and herbs.",
    "images": [
      "/products/shrimp-kadhai.webp"
    ],
    "primaryImage": "/products/shrimp-kadhai.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5080,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5081,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5075,
    "name": "Goat Achari Curry",
    "slug": "goat-achari-curry",
    "price": 18.95,
    "regularPrice": 18.95,
    "formattedPrice": "$18.95",
    "description": "Bone &#8211; in goat cooked in a zesty and tangy pickle &#8211; based tomato sauce with giner and garlic.",
    "shortDescription": "Bone &#8211; in goat cooked in a zesty and tangy pickle &#8211; based tomato sauce with giner and garlic.",
    "images": [
      "/products/goat-achari-curry.webp"
    ],
    "primaryImage": "/products/goat-achari-curry.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5076,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5077,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5070,
    "name": "Lamb Achari Curry",
    "slug": "lamb-achari-curry",
    "price": 18.95,
    "regularPrice": 18.95,
    "formattedPrice": "$18.95",
    "description": "Lamb Cooked in a zesty and tangy pickle &#8211; based tomato sauce with ginger and garlic.",
    "shortDescription": "Lamb Cooked in a zesty and tangy pickle &#8211; based tomato sauce with ginger and garlic.",
    "images": [
      "/products/lamb-achari-curry.webp"
    ],
    "primaryImage": "/products/lamb-achari-curry.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5072,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5073,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5067,
    "name": "Lamb Kadhai",
    "slug": "lamb-kadhai",
    "price": 18.95,
    "regularPrice": 18.95,
    "formattedPrice": "$18.95",
    "description": "Lamb Cooked with chunks of onions &amp; peppers and a blend of herbs and spices.",
    "shortDescription": "Lamb Cooked with chunks of onions &amp; peppers and a blend of herbs and spices.",
    "images": [
      "/products/lamb-kadhai-1.webp"
    ],
    "primaryImage": "/products/lamb-kadhai-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5068,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5069,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5063,
    "name": "Lamb Bhuna Gosht",
    "slug": "lamb-bhuna-gosht",
    "price": 18.95,
    "regularPrice": 18.95,
    "formattedPrice": "$18.95",
    "description": "Slow roasted lamb cooked with warm spices and herbs",
    "shortDescription": "Slow roasted lamb cooked with warm spices and herbs",
    "images": [
      "/products/lamb-bhuna-gosht-1.webp"
    ],
    "primaryImage": "/products/lamb-bhuna-gosht-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5064,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5065,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5059,
    "name": "Chicken Madras",
    "slug": "chicken-madras",
    "price": 17.95,
    "regularPrice": 17.95,
    "formattedPrice": "$17.95",
    "description": "Chicken  Cooked in a tamarind and mustard seeds &#8211; based sauce with a hint of curry powder.",
    "shortDescription": "Chicken  Cooked in a tamarind and mustard seeds &#8211; based sauce with a hint of curry powder.",
    "images": [
      "/products/chicken-madras-1.webp"
    ],
    "primaryImage": "/products/chicken-madras-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5060,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5061,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5055,
    "name": "Chicken Kadhai",
    "slug": "chicken-kadhai",
    "price": 17.95,
    "regularPrice": 17.95,
    "formattedPrice": "$17.95",
    "description": "Chicken cooked in a zesty and tangy pickle &#8211; based tomato sauce with ginger and garlic.",
    "shortDescription": "Chicken cooked in a zesty and tangy pickle &#8211; based tomato sauce with ginger and garlic.",
    "images": [
      "/products/chicken-kadhai.webp"
    ],
    "primaryImage": "/products/chicken-kadhai.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5056,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5057,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5051,
    "name": "Chicken Achari Curry",
    "slug": "chicken-achari-curry",
    "price": 17.95,
    "regularPrice": 17.95,
    "formattedPrice": "$17.95",
    "description": "Chicken cooked in a zesty and tangu pickle &#8211; based tomato sauce with ginger and garlic",
    "shortDescription": "Chicken cooked in a zesty and tangu pickle &#8211; based tomato sauce with ginger and garlic",
    "images": [
      "/products/chicken-achari-curry.webp"
    ],
    "primaryImage": "/products/chicken-achari-curry.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5052,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5053,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5037,
    "name": "Butter Chicken",
    "slug": "butter-chicken",
    "price": 17.95,
    "regularPrice": 17.95,
    "formattedPrice": "$17.95",
    "description": "Shredded Tandoori Chicken in creamy tamato sauce with cashew paste.",
    "shortDescription": "Shredded Tandoori Chicken in creamy tamato sauce with cashew paste.",
    "images": [
      "/products/Butter-chicken.webp"
    ],
    "primaryImage": "/products/Butter-chicken.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5038,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5039,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5042,
    "name": "Chilli Chicken",
    "slug": "chilli-chicken",
    "price": 17.95,
    "regularPrice": 17.95,
    "formattedPrice": "$17.95",
    "description": "Crispy Chicken tossed in onion peppers, soy and chill &#8211; based sauce",
    "shortDescription": "Crispy Chicken tossed in onion peppers, soy and chill &#8211; based sauce",
    "images": [
      "/products/chili-chicken-1.webp"
    ],
    "primaryImage": "/products/chili-chicken-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5048,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5049,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 5041,
    "name": "Chicken Dhaniwal Korma",
    "slug": "chicken-dhaniwal-korma",
    "price": 17.95,
    "regularPrice": 17.95,
    "formattedPrice": "$17.95",
    "description": "Chicken cooked in a yogurt and  coriander &#8211; based sauce with cardamom, spices.",
    "shortDescription": "Chicken cooked in a yogurt and  coriander &#8211; based sauce with cardamom, spices.",
    "images": [
      "/products/chicken-dhaniwal-korma.webp"
    ],
    "primaryImage": "/products/chicken-dhaniwal-korma.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery"
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up"
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5044,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5045,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4933,
    "name": "Aloo Gobi",
    "slug": "aloo-gobi",
    "price": 14.95,
    "regularPrice": 14.95,
    "formattedPrice": "$14.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Aloo-gobi.webp"
    ],
    "primaryImage": "/products/Aloo-gobi.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5035,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5036,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4937,
    "name": "Aloo Methi",
    "slug": "aloo-methi",
    "price": 14.95,
    "regularPrice": 14.95,
    "formattedPrice": "$14.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Aloo-methi-2.webp"
    ],
    "primaryImage": "/products/Aloo-methi-2.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5033,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5034,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4932,
    "name": "Chana Masala",
    "slug": "chana-masala",
    "price": 14.95,
    "regularPrice": 14.95,
    "formattedPrice": "$14.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/chana-masala.webp"
    ],
    "primaryImage": "/products/chana-masala.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5031,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5032,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4938,
    "name": "Aloo Jeera",
    "slug": "aloo-jeera",
    "price": 14.95,
    "regularPrice": 14.95,
    "formattedPrice": "$14.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/aloo-jeera-1.webp"
    ],
    "primaryImage": "/products/aloo-jeera-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5029,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5030,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4949,
    "name": "Kadhai Paneer",
    "slug": "kadhai-paneer",
    "price": 16.95,
    "regularPrice": 16.95,
    "formattedPrice": "$16.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/kadhai-paneer.webp"
    ],
    "primaryImage": "/products/kadhai-paneer.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5027,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5028,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4953,
    "name": "Shahi Paneer",
    "slug": "shahi-paneer",
    "price": 16.95,
    "regularPrice": 16.95,
    "formattedPrice": "$16.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/shahi-paneer-1.webp"
    ],
    "primaryImage": "/products/shahi-paneer-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5025,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5026,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4947,
    "name": "Dal Makhani",
    "slug": "dal-makhani",
    "price": 15.95,
    "regularPrice": 15.95,
    "formattedPrice": "$15.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/dal-makhani.webp"
    ],
    "primaryImage": "/products/dal-makhani.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5023,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5024,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4941,
    "name": "Punjabi Kadhai Pakora",
    "slug": "punjabi-kadhai-pakora",
    "price": 15.95,
    "regularPrice": 15.95,
    "formattedPrice": "$15.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Punjabi-kadhai-pakora.webp"
    ],
    "primaryImage": "/products/Punjabi-kadhai-pakora.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5015,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5016,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4942,
    "name": "Malai Kofta",
    "slug": "malai-kofta",
    "price": 15.95,
    "regularPrice": 15.95,
    "formattedPrice": "$15.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/malai-kofta-1.webp"
    ],
    "primaryImage": "/products/malai-kofta-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5021,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5022,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4954,
    "name": "Chili Paneer",
    "slug": "chili-paneer",
    "price": 16.95,
    "regularPrice": 16.95,
    "formattedPrice": "$16.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/chili-paneer.webp"
    ],
    "primaryImage": "/products/chili-paneer.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 5013,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 5014,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4943,
    "name": "Bhindi Masala",
    "slug": "bhindi-masala",
    "price": 15.95,
    "regularPrice": 15.95,
    "formattedPrice": "$15.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Bhindi-masala-1.webp"
    ],
    "primaryImage": "/products/Bhindi-masala-1.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 4996,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 4998,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4755,
    "name": "Naan",
    "slug": "naan",
    "price": 3.95,
    "regularPrice": 3.95,
    "formattedPrice": "$3.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Naan-381.5-X-317.5.webp"
    ],
    "primaryImage": "/products/Naan-381.5-X-317.5.webp",
    "categories": [
      "Breads",
      "Breakfast",
      "Dinner",
      "Lunch",
      "Non-Veg",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 4979,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 4980,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4744,
    "name": "Paratha",
    "slug": "paratha",
    "price": 4.95,
    "regularPrice": 4.95,
    "formattedPrice": "$4.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/paratha-381.5-X-317.5.webp"
    ],
    "primaryImage": "/products/paratha-381.5-X-317.5.webp",
    "categories": [
      "Breads",
      "Breakfast",
      "Desserts",
      "Dinner",
      "Non-Veg",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 4982,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 4983,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4756,
    "name": "Samosa",
    "slug": "samosa",
    "price": 6.5,
    "regularPrice": 6.5,
    "formattedPrice": "$6.50",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Samosa-381.5-X-317.5.webp"
    ],
    "primaryImage": "/products/Samosa-381.5-X-317.5.webp",
    "categories": [
      "Samosa"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 4984,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 4985,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4948,
    "name": "Matar Paneer",
    "slug": "matar-paneer",
    "price": 16.95,
    "regularPrice": 16.95,
    "formattedPrice": "$16.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/3a9ba618-b4a5-41dd-990a-9ace2ea14360.webp"
    ],
    "primaryImage": "/products/3a9ba618-b4a5-41dd-990a-9ace2ea14360.webp",
    "categories": [
      "Breakfast",
      "Dinner",
      "Lunch",
      "Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 4977,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 4978,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 4726,
    "name": "Mango Lassi",
    "slug": "mango-lassi",
    "price": 4.95,
    "regularPrice": 4.95,
    "formattedPrice": "$4.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/mango-381.5-X-317.5.webp"
    ],
    "primaryImage": "/products/mango-381.5-X-317.5.webp",
    "categories": [
      "Breakfast",
      "Desserts",
      "Dinner",
      "Lunch",
      "Mango Lassi",
      "Non-Veg",
      "Veg",
      "Veg & Non-Veg"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 4974,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          }
        ]
      },
      {
        "id": 4975,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          }
        ]
      }
    ]
  },
  {
    "id": 3269,
    "name": "5 Days Meal",
    "slug": "5-days-meal",
    "price": 74.95,
    "regularPrice": 74.95,
    "formattedPrice": "$74.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/5-day-meal-1.webp"
    ],
    "primaryImage": "/products/5-day-meal-1.webp",
    "categories": [
      "Meal",
      "Tiffin"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 63,
            "name": "5 Day's Plan",
            "slug": "5-days-plan",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 3728,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      },
      {
        "id": 3729,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      }
    ]
  },
  {
    "id": 3249,
    "name": "Veg & Non-Veg Tiffin",
    "slug": "veg-non-veg-tiffin",
    "price": 74.95,
    "regularPrice": 74.95,
    "formattedPrice": "$74.95",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Non-Veg-Mix.webp"
    ],
    "primaryImage": "/products/Non-Veg-Mix.webp",
    "categories": [
      "Tiffin"
    ],
    "isMealPlan": true,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 64,
            "name": "10 Day's Plans",
            "slug": "10-days-plans",
            "default": false
          },
          {
            "id": 65,
            "name": "15 Day's Plans",
            "slug": "15-days-plans",
            "default": false
          },
          {
            "id": 83,
            "name": "30 day's Plan",
            "slug": "30-days-plan",
            "default": false
          },
          {
            "id": 63,
            "name": "5 Day's Plan",
            "slug": "5-days-plan",
            "default": true
          },
          {
            "id": 82,
            "name": "7 Day's Plan",
            "slug": "7-days-plan",
            "default": false
          },
          {
            "id": 73,
            "name": "Daily Delight",
            "slug": "daily-delight",
            "default": false
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 3750,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      },
      {
        "id": 3751,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      },
      {
        "id": 3752,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "30-days-plan"
          }
        ]
      },
      {
        "id": 3753,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "30-days-plan"
          }
        ]
      },
      {
        "id": 3252,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "10-days-plans"
          }
        ]
      },
      {
        "id": 3253,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "15-days-plans"
          }
        ]
      },
      {
        "id": 3254,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      },
      {
        "id": 3256,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "10-days-plans"
          }
        ]
      },
      {
        "id": 3257,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "15-days-plans"
          }
        ]
      },
      {
        "id": 3258,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      }
    ]
  },
  {
    "id": 3234,
    "name": "Non-Veg",
    "slug": "non-veg",
    "price": 14.99,
    "regularPrice": 14.99,
    "formattedPrice": "$14.99",
    "description": "",
    "shortDescription": "",
    "images": [
      "/products/Non-Veg-01.webp"
    ],
    "primaryImage": "/products/Non-Veg-01.webp",
    "categories": [
      "Tiffin",
      "Non-Veg"
    ],
    "isMealPlan": true,
    "isVeg": false,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 64,
            "name": "10 Day's Plans",
            "slug": "10-days-plans",
            "default": false
          },
          {
            "id": 65,
            "name": "15 Day's Plans",
            "slug": "15-days-plans",
            "default": false
          },
          {
            "id": 83,
            "name": "30 day's Plan",
            "slug": "30-days-plan",
            "default": false
          },
          {
            "id": 63,
            "name": "5 Day's Plan",
            "slug": "5-days-plan",
            "default": false
          },
          {
            "id": 82,
            "name": "7 Day's Plan",
            "slug": "7-days-plan",
            "default": false
          },
          {
            "id": 73,
            "name": "Daily Delight",
            "slug": "daily-delight",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 3746,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      },
      {
        "id": 3747,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      },
      {
        "id": 3748,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "30-days-plan"
          }
        ]
      },
      {
        "id": 3749,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "30-days-plan"
          }
        ]
      },
      {
        "id": 3261,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "10-days-plans"
          }
        ]
      },
      {
        "id": 3262,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "15-days-plans"
          }
        ]
      },
      {
        "id": 3263,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      },
      {
        "id": 3264,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "daily-delight"
          }
        ]
      },
      {
        "id": 3265,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "10-days-plans"
          }
        ]
      },
      {
        "id": 3266,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "15-days-plans"
          }
        ]
      },
      {
        "id": 3267,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      },
      {
        "id": 3268,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "daily-delight"
          }
        ]
      }
    ]
  },
  {
    "id": 3151,
    "name": "Veg Tiffin",
    "slug": "veg-tiffin",
    "price": 14.99,
    "regularPrice": 14.99,
    "formattedPrice": "$14.99",
    "description": "🥗 TiffinWales – Veg Tiffin\n\nA wholesome, home-style vegetarian meal made fresh every day — perfect for work, home, or on the go.\n\nIncludes:\n🫓 Soft Roti or Naan – Freshly made and perfectly puffed.\n🍛 Seasonal Sabzi – Cooked with authentic spices and farm-fresh vegetables.\n🥣 Dal or Curry – Light, flavorful, and protein-rich.\n🍚 Steamed Rice – Fragrant and fluffy for a complete meal.",
    "shortDescription": "Please place your tiffin orders at least 24 hours in advance to ensure timely preparation, delivery, or pick-up.",
    "images": [
      "/products/veg-1.webp"
    ],
    "primaryImage": "/products/veg-1.webp",
    "categories": [
      "Tiffin"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 2,
        "name": "Pick-up or Delivery",
        "taxonomy": "pa_pick-up-or-delivery",
        "has_variations": true,
        "terms": [
          {
            "id": 67,
            "name": "Delivery At Your Doorstep",
            "slug": "home-delivery",
            "default": false
          },
          {
            "id": 66,
            "name": "Store Pick-up",
            "slug": "store-pick-up",
            "default": true
          }
        ]
      },
      {
        "id": 1,
        "name": "Tiffin Plans",
        "taxonomy": "pa_tiffin-plans",
        "has_variations": true,
        "terms": [
          {
            "id": 64,
            "name": "10 Day's Plans",
            "slug": "10-days-plans",
            "default": false
          },
          {
            "id": 65,
            "name": "15 Day's Plans",
            "slug": "15-days-plans",
            "default": false
          },
          {
            "id": 83,
            "name": "30 day's Plan",
            "slug": "30-days-plan",
            "default": false
          },
          {
            "id": 63,
            "name": "5 Day's Plan",
            "slug": "5-days-plan",
            "default": false
          },
          {
            "id": 82,
            "name": "7 Day's Plan",
            "slug": "7-days-plan",
            "default": false
          },
          {
            "id": 73,
            "name": "Daily Delight",
            "slug": "daily-delight",
            "default": true
          }
        ]
      }
    ],
    "variations": [
      {
        "id": 3742,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      },
      {
        "id": 3743,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "7-days-plan"
          }
        ]
      },
      {
        "id": 3744,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "30-days-plan"
          }
        ]
      },
      {
        "id": 3745,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "30-days-plan"
          }
        ]
      },
      {
        "id": 3221,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "10-days-plans"
          }
        ]
      },
      {
        "id": 3222,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "10-days-plans"
          }
        ]
      },
      {
        "id": 3223,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "15-days-plans"
          }
        ]
      },
      {
        "id": 3224,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "15-days-plans"
          }
        ]
      },
      {
        "id": 3225,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      },
      {
        "id": 3226,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "5-days-plan"
          }
        ]
      },
      {
        "id": 3227,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "home-delivery"
          },
          {
            "name": "Tiffin Plans",
            "value": "daily-delight"
          }
        ]
      },
      {
        "id": 3228,
        "attributes": [
          {
            "name": "Pick-up or Delivery",
            "value": "store-pick-up"
          },
          {
            "name": "Tiffin Plans",
            "value": "daily-delight"
          }
        ]
      }
    ]
  },
  {
    "id": 5445,
    "name": "Daily Tiffin",
    "slug": "jb-daily-tiffin",
    "price": 14.99,
    "regularPrice": 14.99,
    "formattedPrice": "$14.99",
    "description": "Includes 1 Curry of your choice (Veg or Paneer), Dal, Rice, and 1 Butter Naan OR 2 Phulka Rotis. Prepared fresh daily at our Chelmsford Kitchen (90 Drum Hill Rd, Chelmsford, MA 01824).",
    "shortDescription": "Fresh vegetarian tiffin with 1 Veg or Paneer curry, Dal, Rice &amp; 1 Butter Naan or 2 Phulka Rotis.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp",
    "categories": [
      "Daily & Weekly Tiffins",
      "Location: Chelmsford"
    ],
    "categorySlugs": [
      "chelmsford-daily-weekly-tiffins",
      "location-chelmsford"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 0,
        "name": "Curry Choice",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Veg Jalfrezi",
            "slug": "Veg Jalfrezi"
          },
          {
            "id": 0,
            "name": "Veg Kadhi",
            "slug": "Veg Kadhi"
          },
          {
            "id": 0,
            "name": "Veg Kolhapuri",
            "slug": "Veg Kolhapuri"
          },
          {
            "id": 0,
            "name": "Veg Korma",
            "slug": "Veg Korma"
          },
          {
            "id": 0,
            "name": "Paneer Butter Masala",
            "slug": "Paneer Butter Masala"
          },
          {
            "id": 0,
            "name": "Paneer Tikka Masala",
            "slug": "Paneer Tikka Masala"
          },
          {
            "id": 0,
            "name": "Kadai Paneer",
            "slug": "Kadai Paneer"
          },
          {
            "id": 0,
            "name": "Shahi Paneer",
            "slug": "Shahi Paneer"
          }
        ]
      },
      {
        "id": 0,
        "name": "Bread Choice",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "1 Butter Naan",
            "slug": "1 Butter Naan"
          },
          {
            "id": 0,
            "name": "2 Phulka Rotis",
            "slug": "2 Phulka Rotis"
          }
        ]
      }
    ],
    "variations": []
  },
  {
    "id": 5447,
    "name": "Weekly Subscription (5 Tiffins)",
    "slug": "jb-weekly-5-tiffins",
    "price": 70,
    "regularPrice": 74.95,
    "formattedPrice": "$70.00",
    "description": "5 Complete Tiffins for $70 (Save $4.95). Individual curry and bread selection for each of the 5 tiffins. Includes Dal &amp; Rice. Prepared fresh at our Chelmsford Kitchen (Closed Wednesdays).",
    "shortDescription": "5 Complete Veg Tiffins for $70 (Save $4.95). Includes individual curry &amp; bread choice, Dal &amp; Rice.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-weekly-5-tiffins.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-weekly-5-tiffins.webp",
    "categories": [
      "Daily & Weekly Tiffins",
      "Location: Chelmsford"
    ],
    "categorySlugs": [
      "chelmsford-daily-weekly-tiffins",
      "location-chelmsford"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": true,
    "isVeg": true,
    "attributes": [
      {
        "id": 0,
        "name": "Curry Choice",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "Veg Jalfrezi",
            "slug": "Veg Jalfrezi"
          },
          {
            "id": 0,
            "name": "Veg Kadhi",
            "slug": "Veg Kadhi"
          },
          {
            "id": 0,
            "name": "Veg Kolhapuri",
            "slug": "Veg Kolhapuri"
          },
          {
            "id": 0,
            "name": "Veg Korma",
            "slug": "Veg Korma"
          },
          {
            "id": 0,
            "name": "Paneer Butter Masala",
            "slug": "Paneer Butter Masala"
          },
          {
            "id": 0,
            "name": "Paneer Tikka Masala",
            "slug": "Paneer Tikka Masala"
          },
          {
            "id": 0,
            "name": "Kadai Paneer",
            "slug": "Kadai Paneer"
          },
          {
            "id": 0,
            "name": "Shahi Paneer",
            "slug": "Shahi Paneer"
          }
        ]
      },
      {
        "id": 0,
        "name": "Bread Choice",
        "taxonomy": null,
        "has_variations": false,
        "terms": [
          {
            "id": 0,
            "name": "1 Butter Naan",
            "slug": "1 Butter Naan"
          },
          {
            "id": 0,
            "name": "2 Phulka Rotis",
            "slug": "2 Phulka Rotis"
          }
        ]
      }
    ],
    "variations": []
  },
  {
    "id": 5449,
    "name": "4 Butter Vada Pav",
    "slug": "jb-4-butter-vada-pav",
    "price": 14.99,
    "regularPrice": 14.99,
    "formattedPrice": "$14.99",
    "description": "Pack of 4 signature Butter Vada Pav toasted in butter with spicy garlic chutney and green chutney.",
    "shortDescription": "Pack of 4 signature Butter Vada Pav with spicy garlic chutney &amp; green chutney.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp",
    "categories": [
      "Location: Chelmsford",
      "Special Snacks"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-special-snacks"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5451,
    "name": "4 Dabeli",
    "slug": "jb-4-dabeli",
    "price": 14.99,
    "regularPrice": 14.99,
    "formattedPrice": "$14.99",
    "description": "Pack of 4 authentic Kutchi Dabeli stuffed with spiced potato masala, peanuts, pomegranate &amp; sev.",
    "shortDescription": "Pack of 4 authentic Kutchi Dabeli with potato masala, peanuts, pomegranate &amp; sev.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-dabeli.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-dabeli.webp",
    "categories": [
      "Location: Chelmsford",
      "Special Snacks"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-special-snacks"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5453,
    "name": "Bhaji Pav",
    "slug": "jb-bhaji-pav",
    "price": 14.99,
    "regularPrice": 14.99,
    "formattedPrice": "$14.99",
    "description": "Mumbai&#8217;s pav bhaji — slow-cooked mashed vegetable curry with butter-toasted pav, raw onion and lemon.",
    "shortDescription": "Mumbai-style mashed vegetable curry with butter-toasted pav, raw onion &amp; lemon.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp",
    "categories": [
      "Location: Chelmsford",
      "Pav Bhaji & Chole Bhature"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-pav-bhaji-chole-bhature"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5455,
    "name": "Chole Bhature",
    "slug": "jb-chole-bhature",
    "price": 14.99,
    "regularPrice": 14.99,
    "formattedPrice": "$14.99",
    "description": "Punjabi favourite — spiced chickpea curry with two pillowy deep-fried bhature, onion and pickle.",
    "shortDescription": "Spiced chickpea curry served with two pillowy deep-fried bhature, onion &amp; pickle.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-chole-bhature.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-chole-bhature.webp",
    "categories": [
      "Location: Chelmsford",
      "Pav Bhaji & Chole Bhature"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-pav-bhaji-chole-bhature"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5457,
    "name": "Bombay Veg Sandwich",
    "slug": "jb-bombay-veg-sandwich",
    "price": 6.99,
    "regularPrice": 6.99,
    "formattedPrice": "$6.99",
    "description": "Classic Mumbai street-style layered vegetable sandwich with cilantro-mint chutney &amp; chaat masala.",
    "shortDescription": "Classic Mumbai street-style layered vegetable sandwich with green chutney &amp; chaat masala.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-bombay-veg-sandwich.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-bombay-veg-sandwich.webp",
    "categories": [
      "Location: Chelmsford",
      "Sandwiches"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-sandwiches"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5459,
    "name": "Masala Toast Sandwich",
    "slug": "jb-masala-toast-sandwich",
    "price": 8.49,
    "regularPrice": 8.49,
    "formattedPrice": "$8.49",
    "description": "Crispy butter-toasted sandwich filled with spiced mashed potato masala, onions &amp; green chutney.",
    "shortDescription": "Crispy butter-toasted sandwich filled with spiced mashed potato masala, onions &amp; chutney.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-masala-toast-sandwich.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-masala-toast-sandwich.webp",
    "categories": [
      "Location: Chelmsford",
      "Sandwiches"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-sandwiches"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5461,
    "name": "Veg Cheese Grill Sandwich",
    "slug": "jb-veg-cheese-grill-sandwich",
    "price": 8.99,
    "regularPrice": 8.99,
    "formattedPrice": "$8.99",
    "description": "Triple-layer grilled vegetable sandwich loaded with melted cheese &amp; signature sandwich masala.",
    "shortDescription": "Triple-layer grilled vegetable sandwich loaded with melted cheese &amp; sandwich masala.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-veg-cheese-grill-sandwich.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-veg-cheese-grill-sandwich.webp",
    "categories": [
      "Location: Chelmsford",
      "Sandwiches"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-sandwiches"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5463,
    "name": "Aloo Matar Cheese Grill Sandwich",
    "slug": "jb-aloo-matar-cheese-grill",
    "price": 9.49,
    "regularPrice": 9.49,
    "formattedPrice": "$9.49",
    "description": "Hearty grilled sandwich stuffed with spiced potato &amp; green peas stuffing and melted cheese.",
    "shortDescription": "Hearty grilled sandwich stuffed with spiced potato, green peas &amp; melted cheese.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-aloo-matar-cheese-grill.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-aloo-matar-cheese-grill.webp",
    "categories": [
      "Location: Chelmsford",
      "Sandwiches"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-sandwiches"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5465,
    "name": "Paneer Tikka Grill Sandwich",
    "slug": "jb-paneer-tikka-grill-sandwich",
    "price": 10.99,
    "regularPrice": 10.99,
    "formattedPrice": "$10.99",
    "description": "Smoky marinated paneer tikka cubes grilled with bell peppers, onions, spicy chutney &amp; cheese.",
    "shortDescription": "Smoky marinated paneer tikka cubes grilled with bell peppers, onions, chutney &amp; cheese.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp",
    "categories": [
      "Location: Chelmsford",
      "Sandwiches"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-sandwiches"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5467,
    "name": "Chocolate Cheese Grill Sandwich",
    "slug": "jb-chocolate-cheese-grill",
    "price": 8.99,
    "regularPrice": 8.99,
    "formattedPrice": "$8.99",
    "description": "Fan-favorite sweet-and-savory grilled sandwich with rich chocolate &amp; melted cheese.",
    "shortDescription": "Sweet-and-savory grilled sandwich with rich chocolate &amp; melted cheese.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-chocolate-cheese-grill.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-chocolate-cheese-grill.webp",
    "categories": [
      "Location: Chelmsford",
      "Sandwiches"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-sandwiches"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5469,
    "name": "Masala Chaas",
    "slug": "jb-masala-chaas",
    "price": 3.49,
    "regularPrice": 3.49,
    "formattedPrice": "$3.49",
    "description": "Chilled spiced Indian buttermilk tempered with roasted cumin, fresh cilantro &amp; mint.",
    "shortDescription": "Chilled spiced Indian buttermilk tempered with roasted cumin, cilantro &amp; mint.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-masala-chaas.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-masala-chaas.webp",
    "categories": [
      "Drinks",
      "Location: Chelmsford"
    ],
    "categorySlugs": [
      "chelmsford-drinks",
      "location-chelmsford"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5471,
    "name": "Sweet Lassi",
    "slug": "jb-sweet-lassi",
    "price": 4.49,
    "regularPrice": 4.49,
    "formattedPrice": "$4.49",
    "description": "Traditional thick, creamy chilled sweet yogurt drink lightly scented with cardamom.",
    "shortDescription": "Traditional thick, creamy chilled sweet yogurt drink scented with cardamom.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-sweet-lassi.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-sweet-lassi.webp",
    "categories": [
      "Drinks",
      "Location: Chelmsford"
    ],
    "categorySlugs": [
      "chelmsford-drinks",
      "location-chelmsford"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5473,
    "name": "Mango Lassi (Chelmsford)",
    "slug": "jb-mango-lassi",
    "price": 4.99,
    "regularPrice": 4.99,
    "formattedPrice": "$4.99",
    "description": "Rich Alphonso mango pulp blended smoothly with fresh yogurt.",
    "shortDescription": "Rich Alphonso mango pulp blended smoothly with fresh yogurt.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-mango-lassi-new.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-mango-lassi-new.webp",
    "categories": [
      "Drinks",
      "Location: Chelmsford"
    ],
    "categorySlugs": [
      "chelmsford-drinks",
      "location-chelmsford"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5475,
    "name": "Soft Drinks",
    "slug": "jb-soft-drinks",
    "price": 2.49,
    "regularPrice": 2.49,
    "formattedPrice": "$2.49",
    "description": "Chilled canned soft drinks (Coke, Diet Coke, Sprite, Thums Up, or Limca).",
    "shortDescription": "Chilled canned soft drinks (Coke, Diet Coke, Sprite, Thums Up, or Limca).",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-soft-drinks-new.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-soft-drinks-new.webp",
    "categories": [
      "Drinks",
      "Location: Chelmsford"
    ],
    "categorySlugs": [
      "chelmsford-drinks",
      "location-chelmsford"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5477,
    "name": "Bottled Water",
    "slug": "jb-bottled-water",
    "price": 1.99,
    "regularPrice": 1.99,
    "formattedPrice": "$1.99",
    "description": "Chilled 16.9 fl oz spring bottled water.",
    "shortDescription": "Chilled 16.9 fl oz spring bottled water.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-bottled-water.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-bottled-water.webp",
    "categories": [
      "Drinks",
      "Location: Chelmsford"
    ],
    "categorySlugs": [
      "chelmsford-drinks",
      "location-chelmsford"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5479,
    "name": "Extra Butter Naan",
    "slug": "jb-extra-butter-naan",
    "price": 1.99,
    "regularPrice": 1.99,
    "formattedPrice": "$1.99",
    "description": "Freshly baked soft tandoori naan brushed with warm butter.",
    "shortDescription": "Freshly baked soft tandoori naan brushed with warm butter.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-extra-butter-naan.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-extra-butter-naan.webp",
    "categories": [
      "Location: Chelmsford",
      "Other Add-ons"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-other-addons"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5481,
    "name": "Vada Pav",
    "slug": "jb-vada-pav",
    "price": 3.99,
    "regularPrice": 3.99,
    "formattedPrice": "$3.99",
    "description": "Single signature Butter Vada Pav toasted in butter with spicy garlic chutney.",
    "shortDescription": "Single signature Butter Vada Pav toasted in butter with spicy garlic chutney.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-vada-pav.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-vada-pav.webp",
    "categories": [
      "Location: Chelmsford",
      "Other Add-ons"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-other-addons"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5483,
    "name": "Cheese Vada Pav",
    "slug": "jb-cheese-vada-pav",
    "price": 5.99,
    "regularPrice": 5.99,
    "formattedPrice": "$5.99",
    "description": "Signature toasted Butter Vada Pav generously loaded with melted cheese, spicy garlic chutney, and fresh green chutney.",
    "shortDescription": "Toasted Butter Vada Pav loaded with melted cheese, spicy garlic &amp; green chutney.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-cheese-vada-pav.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-cheese-vada-pav.webp",
    "categories": [
      "Location: Chelmsford",
      "Other Add-ons"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-other-addons"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5485,
    "name": "Dabeli",
    "slug": "jb-dabeli",
    "price": 3.99,
    "regularPrice": 3.99,
    "formattedPrice": "$3.99",
    "description": "Single authentic Kutchi Dabeli loaded with spiced potato masala, peanuts, pomegranate &amp; sev.",
    "shortDescription": "Single authentic Kutchi Dabeli with spiced potato masala, peanuts, pomegranate &amp; sev.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-dabeli.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-dabeli.webp",
    "categories": [
      "Location: Chelmsford",
      "Other Add-ons"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-other-addons"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  },
  {
    "id": 5487,
    "name": "Gulab Jamun",
    "slug": "jb-gulab-jamun",
    "price": 2.49,
    "regularPrice": 2.49,
    "formattedPrice": "$2.49",
    "description": "Warm, melt-in-the-mouth golden milk dumplings soaked in cardamom rose syrup.",
    "shortDescription": "Warm, melt-in-the-mouth golden milk dumplings soaked in cardamom rose syrup.",
    "images": [
      "https://tiffinwales.com/wp-content/uploads/2026/12/jb-gulab-jamun.webp"
    ],
    "primaryImage": "https://tiffinwales.com/wp-content/uploads/2026/12/jb-gulab-jamun.webp",
    "categories": [
      "Location: Chelmsford",
      "Other Add-ons"
    ],
    "categorySlugs": [
      "location-chelmsford",
      "chelmsford-other-addons"
    ],
    "locationSlugs": [
      "chelmsford"
    ],
    "isMealPlan": false,
    "isVeg": true,
    "attributes": [],
    "variations": []
  }
];

export const MEAL_PLAN_TIERS = [
  {
    id: "veg-tiffin",
    image: "/products/veg-1.webp",
    name: "Veg Tiffin (Single Day)",
    days: 1,
    tagline: "Single Day Fresh Meal",
    price: 14.99,
    formattedPrice: "$14.99",
    savings: "Standard price",
    popular: false,
    badge: "100% Pure Veg",
    dietType: "veg",
    dietLabel: "Pure Vegetarian",
    slug: "veg-tiffin",
    description: "Daily fresh homemade vegetarian meal delivered right to your door or ready for pickup.",
    inclusions: [
      "1 Main Paneer / Sabzi + 1 Comforting Dal",
      "Fresh Roti (2 pcs) or Fluffy Naan",
      "Jeera Basmati Rice",
      "Fresh Salad & Raita",
      "Daily Chef Special Veg Rotation"
    ]
  },
  {
    id: "non-veg",
    image: "/products/Non-Veg-01.webp",
    name: "Non-Veg Tiffin (Single Day)",
    days: 1,
    tagline: "Single Day Fresh Non-Veg",
    price: 14.99,
    formattedPrice: "$14.99",
    savings: "Standard price",
    popular: false,
    badge: "Authentic Non-Veg",
    dietType: "non-veg",
    dietLabel: "Non-Vegetarian",
    slug: "non-veg",
    description: "Daily fresh homemade chicken/lamb curry with lentils, bread, rice, and fresh salad.",
    inclusions: [
      "1 Non-Veg Main Curry (Chicken / Meat) + 1 Dal",
      "Fresh Roti (2 pcs) or Fluffy Naan",
      "Jeera Basmati Rice",
      "Fresh Salad & Chutney",
      "Daily Chef Special Non-Veg Rotation"
    ]
  },
  {
    id: "veg-non-veg-tiffin",
    image: "/products/Non-Veg-Mix.webp",
    name: "Veg & Non-Veg Mix Tiffin",
    days: 1,
    tagline: "The Best of Both Worlds",
    price: 14.99,
    formattedPrice: "$14.99",
    savings: "Standard price",
    popular: false,
    badge: "Veg + Non-Veg Combo",
    dietType: "mix",
    dietLabel: "Veg & Non-Veg Mix",
    slug: "veg-non-veg-tiffin",
    description: "The ideal combo tiffin with vegetarian delicacies paired with tender non-vegetarian curries.",
    inclusions: [
      "1 Veg Special + 1 Non-Veg Special Curry",
      "Fresh Roti (2 pcs) or Fluffy Naan",
      "Fragrant Basmati Rice",
      "Fresh Salad & Pickles",
      "Zero preservatives, fresh guaranteed"
    ]
  },
  {
    id: "2-day",
    image: "/products/2-Days-meal.webp",
    name: "2 Days Meal Pack",
    days: 2,
    tagline: "Weekend or Mid-Week Essentials",
    price: 29.98,
    formattedPrice: "$29.98",
    savings: "Save on delivery fees",
    popular: false,
    badge: "Starter",
    dietType: "both",
    dietLabel: "Veg, Non-Veg & Mix Options",
    slug: "2-days-meal",
    description: "Perfect for busy mid-week days or a wholesome home-cooked weekend.",
    inclusions: [
      "2 Days Fresh Meal Delivery",
      "Choice of Veg, Non-Veg or Mix Plans",
      "Fresh Breads (Naan or Rotis)",
      "Aromatic Rice & Homestyle Dal",
      "Zero preservatives, fresh guaranteed"
    ]
  },
  {
    id: "3-day",
    image: "/products/3-day-meal-plan.webp",
    name: "3 Days Meal Pack",
    days: 3,
    tagline: "Student & Work Week Favorite",
    price: 44.97,
    formattedPrice: "$44.97",
    savings: "Most convenient for 3-day shifts",
    popular: false,
    badge: "Convenient",
    dietType: "both",
    dietLabel: "Veg, Non-Veg & Mix Options",
    slug: "3-days-meal",
    description: "Enjoy 3 nutritious, homestyle Indian meals tailored to your taste.",
    inclusions: [
      "3 Days Daily Fresh Meals",
      "Veg, Non-Veg or Mix Delights",
      "Custom Spice Level (Mild / Medium / Hot)",
      "Authentic Punjabi & Regional Recipes",
      "Flexible Pickup or Doorstep Delivery"
    ]
  },
  {
    id: "4-day",
    image: "/products/4-Days-meal.webp",
    name: "4 Days Meal Pack",
    days: 4,
    tagline: "Full Weekday Routine",
    price: 59.96,
    formattedPrice: "$59.96",
    savings: "Save time cooking",
    popular: false,
    badge: "Popular",
    dietType: "both",
    dietLabel: "Veg, Non-Veg & Mix Options",
    slug: "4-days-meal",
    description: "Four days of hot, hearty homemade cooking without kitchen hassle.",
    inclusions: [
      "4 Days Complete Meal Boxes",
      "Choice of Veg, Non-Veg or Mix Curries",
      "Fresh Tandoori Roti or Naan",
      "Fragrant Basmati Rice & Salads",
      "Cambridge & Boston Free Zone Pickup Available"
    ]
  },
  {
    id: "5-day",
    image: "/products/5-day-meal-1.webp",
    name: "5 Days Meal Plan",
    days: 5,
    tagline: "Flagship Monday - Friday Routine",
    price: 74.95,
    formattedPrice: "$74.95",
    savings: "BEST VALUE • ONE DELIVERY FEE",
    popular: true,
    badge: "⭐ Best Value",
    dietType: "both",
    dietLabel: "Veg, Non-Veg & Mix Options",
    slug: "5-days-meal",
    description: "Our #1 requested plan by Harvard, MIT students, tech professionals, and families in Boston & Cambridge.",
    inclusions: [
      "5 Full Consecutive Days (Mon-Fri)",
      "Veg, Non-Veg, or Veg/Non-Veg Mix Options",
      "Single Delivery Charge Only",
      "Full Meal: 2 Dishes + Roti/Naan + Rice + Salad",
      "Pause or Skip Any Day via Dashboard"
    ]
  },
  {
    id: "7-day",
    image: "/products/7-day-meal-plan.webp",
    name: "7 Days Meal Plan",
    days: 7,
    tagline: "Full Week 360° Meal Plan",
    price: 104.93,
    formattedPrice: "$104.93",
    savings: "Full week peace of mind",
    popular: false,
    badge: "Full Week",
    dietType: "both",
    dietLabel: "Veg, Non-Veg & Mix Options",
    slug: "7-days-meal",
    description: "Complete week coverage for Monday through Sunday. Never worry about cooking all week.",
    inclusions: [
      "7 Days Fresh Meals (Monday – Sunday)",
      "Veg, Non-Veg or Mix Weekend Specials included",
      "Daily Fresh Bread & Rice",
      "High Protein Veg & Non-Veg Choices",
      "Doorstep delivery on your schedule"
    ]
  }
];


export const WEEKLY_MENU_SCHEDULE = [
  {
    day: "Monday",
    veg: {
      dish1: "Dal Makhani",
      dish2: "Aloo Gobi Masala",
      bread: "2 Fresh Tandoori Rotis",
      rice: "Jeera Basmati Rice",
      salad: "Cucumber Onion Kachumber"
    },
    nonVeg: {
      dish1: "Butter Chicken",
      dish2: "Dal Tadka",
      bread: "Plain / Garlic Naan",
      rice: "Aromatic Basmati Rice",
      salad: "Mint Onion Salad"
    }
  },
  {
    day: "Tuesday",
    veg: {
      dish1: "Chana Masala (Amritsari)",
      dish2: "Aloo Methi Sukhi Sabzi",
      bread: "2 Whole Wheat Rotis",
      rice: "Peas Pulao Rice",
      salad: "Spiced Green Salad"
    },
    nonVeg: {
      dish1: "Chicken Kadhai with Bell Peppers",
      dish2: "Panchmel Dal",
      bread: "2 Fresh Rotis",
      rice: "Steamed Basmati Rice",
      salad: "Pickled Onions"
    }
  },
  {
    day: "Wednesday",
    veg: {
      dish1: "Shahi Paneer in Creamy Gravy",
      dish2: "Yellow Moong Dal Tadka",
      bread: "Butter Naan",
      rice: "Cumin Saffron Rice",
      salad: "Fresh Garden Salad & Boondi Raita"
    },
    nonVeg: {
      dish1: "Chicken Madras (Spicy Coconut Gravy)",
      dish2: "Chana Masala",
      bread: "2 Tandoori Rotis",
      rice: "Basmati Rice",
      salad: "Lemon Chile Salad"
    }
  },
  {
    day: "Thursday",
    veg: {
      dish1: "Punjabi Kadhi Pakora",
      dish2: "Aloo Jeera",
      bread: "2 Fresh Rotis",
      rice: "Steamed White Basmati Rice",
      salad: "Fried Chili & Onion"
    },
    nonVeg: {
      dish1: "Chicken Dhaniwal Korma",
      dish2: "Dal Makhani",
      bread: "Fresh Naan",
      rice: "Jeera Rice",
      salad: "Kachumber Salad"
    }
  },
  {
    day: "Friday",
    veg: {
      dish1: "Kadhai Paneer with Roasted Spices",
      dish2: "Bhindi Masala (Crisp Okra)",
      bread: "2 Butter Rotis",
      rice: "Basmati Pulao",
      salad: "Cucumber Raita"
    },
    nonVeg: {
      dish1: "Tender Goat Achari Curry",
      dish2: "Yellow Dal Fry",
      bread: "Garlic Naan",
      rice: "Basmati Rice",
      salad: "Mint Chutney Salad"
    }
  },
  {
    day: "Saturday",
    veg: {
      dish1: "Malai Kofta in Velvety Cashew Sauce",
      dish2: "Dal Tadka",
      bread: "2 Fresh Rotis",
      rice: "Jeera Rice",
      salad: "Chef's Special Salad"
    },
    nonVeg: {
      dish1: "Lamb Bhuna Gosht (Slow Cooked)",
      dish2: "Aloo Gobi",
      bread: "2 Tandoori Rotis",
      rice: "Fluffy Basmati Rice",
      salad: "Onion Ring Salad"
    }
  },
  {
    day: "Sunday",
    veg: {
      dish1: "Matar Paneer Homestyle",
      dish2: "Dal Makhani",
      bread: "Crispy Paratha",
      rice: "Vegetable Biryani Rice",
      salad: "Mixed Raita & Gulab Jamun"
    },
    nonVeg: {
      dish1: "Special Chicken Tikka Masala",
      dish2: "Dal Makhani",
      bread: "Butter Naan",
      rice: "Fragrant Chicken Biryani Rice",
      salad: "Raita & Dessert"
    }
  }
];

export const SERVICE_ZIP_CODES = [
  { zip: "02138", name: "Cambridge (Harvard Sq)", zone: "Local Zone (0-2 mi)" },
  { zip: "02139", name: "Cambridge (Central / MIT)", zone: "Local Zone (0-2 mi)" },
  { zip: "02140", name: "Cambridge (North / Porter)", zone: "Local Zone (1-3 mi)" },
  { zip: "02141", name: "East Cambridge", zone: "Local Zone (1-3 mi)" },
  { zip: "02142", name: "Kendall Square", zone: "Local Zone (1-3 mi)" },
  { zip: "02134", name: "Allston", zone: "Extended Zone (2-4 mi)" },
  { zip: "02135", name: "Brighton", zone: "Extended Zone (3-5 mi)" },
  { zip: "02143", name: "Somerville", zone: "Extended Zone (2-4 mi)" },
  { zip: "02144", name: "Davis Square / Somerville", zone: "Extended Zone (2-4 mi)" },
  { zip: "02145", name: "East Somerville", zone: "Extended Zone (2-4 mi)" },
  { zip: "02215", name: "Boston (BU / Fenway)", zone: "Boston Metro (3-5 mi)" },
  { zip: "02115", name: "Boston (Northeastern / Back Bay)", zone: "Boston Metro (3-5 mi)" },
  { zip: "02116", name: "Boston (Copley / South End)", zone: "Boston Metro (3-5 mi)" },
  { zip: "02114", name: "Boston (Beacon Hill / MGH)", zone: "Boston Metro (3-5 mi)" },
  { zip: "02111", name: "Boston Downtown / Chinatown", zone: "Boston Metro (3-6 mi)" }
];

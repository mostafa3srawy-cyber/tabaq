/* طبق — بيانات المنصة: المطاعم، المنيو، وإعدادات منشئ الطبق */
window.TABAQ = (function(){


const T = {
  tenants: {
    napoli: {
      id:'napoli', name:'بيتزا نابولي', tag:'فرن حطب. بيتزا إيطالية.',
      address:'٢٤ شارع السوق، المعادي، القاهرة', openNow:true,
      notice:'مقفول يوم الجمعة ٢٥ ديسمبر (الكريسماس)',
      logo:'', brand:'#C8450B', accent:'#C8450B', tables:6, demo:true, builder:'pizza',
      diet:['الكل','نباتي','فيجان','بدون جلوتين','بدون ألبان','بدون مكسرات','حلال','حار'],
      extras:[
        {id:'x1', name:'جبنة زيادة', price:22},
        {id:'x2', name:'بيبروني زيادة', price:25},
        {id:'x3', name:'صوص ثوم', price:15},
        {id:'x4', name:'مشروب غازي', price:20}
      ],
      menu: [
        {name:'مقبلات', items:[
          {id:'fries', name:'فرايز مقرمشة', desc:'بطاطس مقلية، ملح بحري، روزماري', kcal:'٤٢٠', tags:['نباتي'], sizes:[{l:'وسط',p:45},{l:'كبير',p:65}], img:'asset_fries.png', pick:true},
          {id:'slaw', name:'كول سلو', desc:'كرنب، جزر، صوص كريمي', kcal:'١٨٠', tags:['نباتي','بدون جلوتين'], sizes:[{l:'وسط',p:35}], img:'asset_slaw.png'},
          {id:'knots', name:'أصابع ثوم', desc:'عجين الفرن، زبدة ثوم، بقدونس', kcal:'٣١٠', tags:['نباتي'], sizes:[{l:'٦ قطع',p:40}]}
        ]},
        {name:'بيتزا', items:[
          {id:'build', name:'ابنِ بيتزاك', desc:'اختار الإضافات وإحنا نخبزها لك', sizes:[{l:'',p:120}], build:'pizza'},
          {id:'margherita', name:'مارجريتا', desc:'صوص طماطم، موزاريلا، باسيل طازج', kcal:'٧٨٠–١١٥٠', tags:['نباتي'], sizes:[{l:'صغير',p:120},{l:'وسط',p:165},{l:'كبير',p:210}], img:'p_margherita.jpg', pick:true},
          {id:'pepperoni', name:'بيبروني', desc:'صوص طماطم، موزاريلا، بيبروني', kcal:'٩٢٠–١٣٤٠', tags:[], sizes:[{l:'صغير',p:130},{l:'وسط',p:175},{l:'كبير',p:220}], img:'p_pepperoni.jpg', pick:true},
          {id:'veg', name:'فيجيتاريان', desc:'صوص طماطم، موزاريلا، مشروم، زيتون، باسيل', kcal:'٧٦٠–١١٠٠', tags:['نباتي'], sizes:[{l:'صغير',p:135},{l:'وسط',p:180},{l:'كبير',p:225}], img:'p_veg.jpg', pick:true},
          {id:'spicy', name:'بيبروني حار', desc:'صوص طماطم، موزاريلا، بيبروني، فلفل حار', kcal:'٩٥٠–١٣٨٠', tags:['حار'], sizes:[{l:'صغير',p:130},{l:'وسط',p:175},{l:'كبير',p:220}], img:'p_spicy.jpg', pick:true},
          {id:'mushroom', name:'مشروم', desc:'صوص طماطم، موزاريلا، مشروم', kcal:'٨٠٠–١١٦٠', tags:['نباتي'], sizes:[{l:'صغير',p:125},{l:'وسط',p:170},{l:'كبير',p:215}], img:'p_mushroom.jpg', pick:true},
          {id:'olive', name:'زيتون وباسيل', desc:'صوص طماطم، موزاريلا، زيتون أسود، باسيل', kcal:'٧٩٠–١١٢٠', tags:['نباتي'], sizes:[{l:'صغير',p:125},{l:'وسط',p:170},{l:'كبير',p:215}], img:'p_olive.jpg'}
        ]},
        {name:'مكرونة', items:[
          {id:'arrabiata', name:'بيني أرابياتا', desc:'صوص طماطم حار، ثوم، فلفل', kcal:'٦٥٠', tags:['نباتي','حار'], sizes:[{l:'طبق',p:135}]},
          {id:'alfredo', name:'فيتوتشيني ألفريدو', desc:'صوص كريمة، بارميزان', kcal:'٧٩٠', tags:['نباتي'], sizes:[{l:'طبق',p:145}]}
        ]},
        {name:'مشروبات', items:[
          {id:'cola', name:'كولا', desc:'٣٣٠ مل', kcal:'١٤٠', tags:['بدون جلوتين'], sizes:[{l:'',p:20}], img:'asset_drink.png'},
          {id:'water', name:'مياه معدنية', desc:'٦٠٠ مل', kcal:'', tags:['بدون جلوتين'], sizes:[{l:'',p:12}]},
          {id:'lemon', name:'ليمون بالنعناع', desc:'طازج', kcal:'٩٠', tags:['نباتي','بدون جلوتين'], sizes:[{l:'',p:35}]}
        ]},
        {name:'حلويات', items:[
          {id:'tiramisu', name:'تيراميسو', desc:'قهوة، ماسكاربوني', kcal:'٤٢٠', tags:['نباتي'], sizes:[{l:'',p:55}]},
          {id:'brownie', name:'براوني شوكولاتة', desc:'مع آيس كريم فانيليا', kcal:'٥١٠', tags:['نباتي'], sizes:[{l:'',p:60}]}
        ]}
      ]
    }
  },
  builders: {
    pizza: {
      id:'pizza', name:'بيتزا — ابنِ طبقك', halfFactor:0.6, quarterFactor:0.4, baseImg:'pizza_base.png', surface:'surface.jpg',
      stepTitles:{size:'اختار المقاس', crust:'العجينة', sauce:'الصوص', cheese:'الجبنة', toppings:'الإضافات'},
      stepSubs:{size:'المقاس بيغيّر شكل الطبق وسعره', crust:'العجينة بتغيّر الحرف والسعر', sauce:'الصوص بيتغطّى على الطبق', cheese:'الجبنة بتسيح فوق الصوص', toppings:'كل إضافة بتترسم على الطبق — كامل أو نص أو ربع'},
      sizes:[
        {id:'s', label:'صغير', desc:'٢٢ سم', price:120, scale:0.78, count:8},
        {id:'m', label:'وسط', desc:'٣٠ سم', price:165, scale:1.00, count:11},
        {id:'l', label:'كبير', desc:'٣٨ سم', price:210, scale:1.18, count:14}
      ],
      crusts:[
        {id:'classic', label:'عادية', price:0},
        {id:'thick', label:'سميكة', price:20},
        {id:'stuffed', label:'محشي جبنة', price:35}
      ],
      sauces:[
        {id:'tomato', label:'طماطم', price:0},
        {id:'white', label:'وايت صوص', price:12, white:true},
        {id:'spicy', label:'حار', price:10}
      ],
      cheeses:[
        {id:'mozz', label:'موزاريلا', price:25},
        {id:'cheddar', label:'شيدر', price:30},
        {id:'none', label:'بدون', price:0}
      ],
      toppings:[
        {id:'pepperoni', label:'بيبروني', desc:'شرائح متبلة', price:25, art:'img', srcs:['t_pepperoni_0.png','t_pepperoni_1.png','t_pepperoni_2.png','t_pepperoni_3.png'], src:'t_pepperoni_0.png', imgK:0.34, seed:101, density:1.1},
        {id:'mushroom', label:'مشروم', desc:'شرائح طازة', price:20, art:'img', srcs:['t_mushroom_0.png','t_mushroom_1.png','t_mushroom_2.png','t_mushroom_3.png'], src:'t_mushroom_0.png', imgK:0.34, seed:202, density:1.0},
        {id:'olive', label:'زيتون أسود', desc:'حلقات', price:15, art:'img', srcs:['t_olive_0.png','t_olive_1.png','t_olive_2.png','t_olive_3.png'], src:'t_olive_0.png', imgK:0.26, seed:303, density:1.25},
        {id:'basil', label:'باسيل', desc:'ورق طازج', price:12, art:'img', srcs:['t_basil_0.png','t_basil_1.png','t_basil_2.png','t_basil_3.png'], src:'t_basil_0.png', imgK:0.40, seed:404, density:0.8},
        {id:'jalapeno', label:'فلفل حار', desc:'حلقات', price:15, art:'img', srcs:['t_jalapeno_0.png','t_jalapeno_1.png','t_jalapeno_2.png','t_jalapeno_3.png'], src:'t_jalapeno_0.png', imgK:0.28, seed:505, density:1.0},
        {id:'onion', label:'بصل', desc:'شرائح', price:12, art:'onion', seed:606, density:0.9},
        {id:'pepper', label:'فلفل ألوان', desc:'شرائح', price:18, art:'pepper', seed:707, density:0.9},
        {id:'cheese', label:'جبنة زيادة', desc:'قطع', price:22, art:'cheese', seed:808, density:0.9},
        {id:'chicken', label:'فرايد تشيكن', desc:'قطع بازوكا', price:30, art:'chicken', seed:909, density:0.85}
      ],
      extras:[
        {id:'garlic', label:'صوص ثوم', price:15},
        {id:'hot', label:'صوص حار', price:10},
        {id:'drink', label:'مشروب غازي', price:20}
      ]
    }
  }
};
return T;
})();

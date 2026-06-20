"use client";


import { motion } from "framer-motion";

import {
 ShoppingCart,
 Leaf
} from "lucide-react";



export default function Products(){



const products=[


{
image:"/images/tomates.jpg",
name:"Tomates Bio",
description:
"Tomates fraîches cultivées naturellement.",
category:"Légumes"
},



{
image:"/images/lait.jpg",
name:"Lait Fermier",
description:
"Lait naturel provenant de notre élevage.",
category:"Élevage"
},




{
image:"/images/cereales.jpg",
name:"Céréales",
description:
"Production céréalière de haute qualité.",
category:"Agriculture"
}



];





return(


<section

className="
py-24
bg-white
"

>


<div

className="
container
mx-auto
px-6

"

>




{/* TITRE */}


<motion.div


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


viewport={{
once:true
}}


className="
text-center
mb-14
"

>


<span

className="
text-farm-green
font-semibold
uppercase
"

>

Nos produits

</span>



<h2

className="
text-4xl
font-bold
mt-3
text-gray-900
"

>

Des produits naturels
et de qualité


</h2>



<p

className="
mt-4
text-gray-600
"

>

Découvrez nos productions issues
d'une agriculture responsable.


</p>



</motion.div>










{/* CARTES */}


<div

className="
grid

md:grid-cols-3

gap-8

"

>



{


products.map((product,index)=>(



<motion.div


key={index}


initial={{

opacity:0,

y:60

}}


whileInView={{

opacity:1,

y:0

}}



transition={{

duration:0.6,

delay:index*0.2

}}


viewport={{

once:true

}}



className="

bg-white

rounded-3xl

shadow-lg

overflow-hidden

border

hover:shadow-2xl

transition

"

>




{/* IMAGE */}



<div

className="
relative
overflow-hidden
h-64
"

>



<img


src={product.image}


alt={product.name}


className="

w-full

h-full

object-cover

hover:scale-110

transition

duration-500

"

/>





{/* Badge */}



<div

className="

absolute

top-4

left-4

bg-farm-green

text-white

px-4

py-1

rounded-full

flex

items-center

gap-2

text-sm

"

>


<Leaf size={16}/>


Bio


</div>






</div>









{/* CONTENU */}



<div

className="
p-6
"

>



<span

className="
text-sm
text-farm-green
font-medium
"

>

{product.category}

</span>




<h3

className="
text-2xl
font-bold
mt-2
"

>

{product.name}

</h3>






<p

className="
text-gray-600
mt-3

"

>

{product.description}

</p>








<button

className="

mt-6

flex

items-center

gap-2

bg-farm-yellow

text-black

px-5

py-3

rounded-full

font-semibold

"

>


<ShoppingCart size={18}/>


Commander


</button>







</div>






</motion.div>



))


}





</div>






</div>



</section>



)



}
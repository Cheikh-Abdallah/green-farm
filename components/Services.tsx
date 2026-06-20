"use client";


import { motion } from "framer-motion";

import {
  Sprout,
  Milk,
  Tractor
} from "lucide-react";



export default function Services(){



const services=[


{
icon:<Sprout size={45}/>,
title:"Culture végétale",
description:
"Production de fruits et légumes naturels avec des méthodes agricoles responsables."
},



{
icon:<Milk size={45}/>,
title:"Élevage moderne",
description:
"Un élevage respectueux basé sur la qualité et le bien-être animal."
},



{
icon:<Tractor size={45}/>,
title:"Agriculture durable",
description:
"Des techniques innovantes pour préserver nos ressources naturelles."
}



];




return(


<section

className="
py-24
bg-gray-50
"

>


<div

className="
container
mx-auto
px-6
"

>


{/* Titre */}


<motion.div


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:0.7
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

Nos activités

</span>



<h2

className="
text-4xl
font-bold
mt-3
text-gray-900
"

>


Des solutions agricoles
innovantes


</h2>



<p

className="
text-gray-600
mt-4
max-w-2xl
mx-auto
"

>

Nous développons une agriculture moderne
alliant technologie, qualité et respect
de l'environnement.

</p>



</motion.div>








{/* Cards */}


<div

className="
grid

md:grid-cols-3

gap-8

"

>



{

services.map((service,index)=>(


<motion.div


key={index}



initial={{

opacity:0,

y:50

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



whileHover={{

y:-10

}}



className="

bg-white

rounded-3xl

p-8

shadow-lg

hover:shadow-2xl

transition

"

>



<div

className="

w-16

h-16

rounded-full

bg-green-100

flex

items-center

justify-center

text-farm-green

mb-6

"

>


{service.icon}


</div>







<h3

className="
text-2xl
font-bold
mb-3
"

>

{service.title}

</h3>







<p

className="
text-gray-600
leading-relaxed
"

>

{service.description}

</p>







<button

className="
mt-6
text-farm-green
font-semibold
hover:text-farm-yellow
transition
"

>

En savoir plus →

</button>





</motion.div>



))


}





</div>




</div>



</section>



)

}
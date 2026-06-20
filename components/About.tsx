"use client";


import { motion } from "framer-motion";

import {
  Sprout,
  Users,
  Award
} from "lucide-react";




export default function About(){


const stats=[

{
icon:<Sprout size={35}/>,
number:"20+",
title:"Années d'expérience"
},


{
icon:<Users size={35}/>,
number:"500+",
title:"Clients satisfaits"
},


{
icon:<Award size={35}/>,
number:"100%",
title:"Production naturelle"
}



];




return(


<section

className="
py-20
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


<div

className="
grid
md:grid-cols-2
gap-12
items-center
"

>



{/* IMAGE */}


<motion.div


initial={{
opacity:0,
x:-50
}}


whileInView={{
opacity:1,
x:0
}}


transition={{
duration:0.8
}}


viewport={{
once:true
}}


>


<img

src="/images/about-farm.jpg"

alt="Notre ferme"

className="

rounded-3xl

shadow-xl

w-full

object-cover

h-[500px]

"

/>


</motion.div>







{/* TEXTE */}


<motion.div


initial={{
opacity:0,
x:50
}}


whileInView={{
opacity:1,
x:0
}}


transition={{
duration:0.8
}}


viewport={{
once:true
}}


>



<span

className="
text-farm-green
font-semibold
uppercase
"

>

À propos de nous

</span>





<h2

className="

text-4xl

font-bold

mt-4

text-gray-900

"

>


Une agriculture moderne
au service de demain


</h2>






<p

className="

mt-6

text-gray-600

leading-relaxed

"

>


GreenFarm est une entreprise agricole
qui développe une production responsable.

Nous combinons technologie,
savoir-faire local et respect de
l'environnement pour offrir des produits
sains et naturels.


</p>







{/* Statistiques */}


<div

className="

grid

grid-cols-3

gap-5

mt-10

"

>


{
stats.map((item,index)=>(


<motion.div

key={index}


whileHover={{
scale:1.05
}}


className="

bg-green-50

rounded-2xl

p-5

text-center

"

>


<div

className="
flex
justify-center

text-farm-green

mb-3

"

>

{item.icon}


</div>


<h3

className="
text-3xl
font-bold
text-farm-green
"

>

{item.number}

</h3>



<p

className="
text-sm
text-gray-600
"

>

{item.title}

</p>



</motion.div>



))


}



</div>







</motion.div>





</div>


</div>


</section>



)



}
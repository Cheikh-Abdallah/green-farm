"use client";


import { motion } from "framer-motion";

import {
  Star
} from "lucide-react";



export default function Testimonials(){


const testimonials=[


{
name:"Mamadou Ndiaye",
role:"Client particulier",
image:"/images/client1.jpg",
text:
"Les produits GreenFarm sont toujours frais et de très bonne qualité."
},



{
name:"Fatou Diop",
role:"Restauratrice",
image:"/images/client2.jpg",
text:
"Nous travaillons avec cette ferme depuis plusieurs années. Service excellent."
},




{
name:"Ousmane Fall",
role:"Partenaire agricole",
image:"/images/client3.jpg",
text:
"Une équipe sérieuse avec une vraie vision de l'agriculture durable."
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

Témoignages

</span>



<h2

className="
text-4xl
font-bold
mt-3
"

>

Ce que nos clients disent


</h2>



<p

className="
text-gray-600
mt-4
"

>

La satisfaction de nos clients est notre
plus grande réussite.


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

testimonials.map((item,index)=>(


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

bg-gray-50

rounded-3xl

p-8

shadow-md

hover:shadow-xl

transition

"

>





{/* Etoiles */}


<div

className="
flex
gap-1
mb-5
text-farm-yellow
"

>


{

[1,2,3,4,5].map((star)=>(


<Star

key={star}

size={20}

fill="currentColor"

/>


))


}


</div>









{/* Texte */}


<p

className="
text-gray-600
italic
leading-relaxed

"

>


"{item.text}"


</p>









{/* Client */}


<div

className="
flex
items-center
gap-4
mt-6

"

>


<img


src={item.image}


alt={item.name}


className="

w-14

h-14

rounded-full

object-cover

"

/>




<div>


<h3

className="
font-bold
"

>

{item.name}

</h3>



<p

className="
text-sm
text-gray-500
"

>

{item.role}

</p>


</div>



</div>







</motion.div>



))


}




</div>







</div>


</section>



)

}
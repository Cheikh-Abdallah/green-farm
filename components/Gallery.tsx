"use client";


import { motion } from "framer-motion";

import {
  ImageIcon
} from "lucide-react";



export default function Gallery(){



const images=[


{
src:"/images/culture.jpg",
title:"Culture végétale"
},


{
src:"/images/tractor.jpg",
title:"Machines agricoles"
},


{
src:"/images/elevage.jpg",
title:"Notre élevage"
},


{
src:"/images/recolte.jpg",
title:"Récolte"
},


{
src:"/images/greenhouse.jpg",
title:"Serres modernes"
},


{
src:"/images/team-farm.jpg",
title:"Notre équipe"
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

Galerie

</span>




<h2

className="
text-4xl
font-bold
mt-3
text-gray-900
"

>


Découvrez notre univers agricole


</h2>





<p

className="
mt-4
text-gray-600
"

>


Des images qui racontent notre passion
pour une agriculture responsable.


</p>




</motion.div>









{/* GALERIE */}



<div

className="

grid

grid-cols-1

sm:grid-cols-2

lg:grid-cols-3

gap-6

"

>




{


images.map((image,index)=>(


<motion.div


key={index}


initial={{

opacity:0,

scale:0.8

}}


whileInView={{

opacity:1,

scale:1

}}


transition={{

duration:0.5,

delay:index*0.1

}}


viewport={{

once:true

}}



whileHover={{

scale:1.03

}}



className="

relative

overflow-hidden

rounded-3xl

group

h-80

"

>





<img


src={image.src}


alt={image.title}


className="

w-full

h-full

object-cover

transition

duration-500

group-hover:scale-110

"

/>






{/* Overlay */}


<div

className="

absolute

inset-0

bg-gradient-to-t

from-black/70

to-transparent

opacity-0

group-hover:opacity-100

transition

flex

items-end

p-6

"

>


<div

className="
text-white
flex
items-center
gap-3
"

>


<ImageIcon/>


<h3

className="
font-semibold
text-xl
"

>

{image.title}

</h3>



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
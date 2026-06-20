"use client";


import { motion } from "framer-motion";
import { ArrowRight, Leaf, Play } from "lucide-react";


export default function Hero(){


return (


<section
className="
relative
min-h-screen
flex
items-center
overflow-hidden
"
>


{/* Image background */}

<div
className="
absolute
inset-0
bg-cover
bg-center
"
style={{
backgroundImage:"url('/images/farm-hero.jpg')"
}}
>


</div>



{/* Overlay + Gradient */}

<div
className="
absolute
inset-0
bg-gradient-to-r
from-green-950/90
via-green-900/70
to-black/30
"

>

</div>




{/* Contenu */}

<div
className="
relative
z-10
container
mx-auto
px-6
md:px-12
text-white
"
>


<motion.div


initial={{
opacity:0,
y:50
}}


animate={{
opacity:1,
y:0
}}


transition={{
duration:0.8
}}


className="
max-w-3xl
"

>



{/* Badge */}


<div
className="
inline-flex
items-center
gap-2
bg-white/10
border
border-green-400
rounded-full
px-5
py-2
mb-6
backdrop-blur
"

>

<Leaf
size={18}
className="text-yellow-400"
/>


<span>
Agriculture durable & responsable
</span>


</div>





{/* Titre */}


<h1

className="
text-4xl
md:text-6xl
font-bold
leading-tight

"

>


Cultivons aujourd'hui


<span
className="
block
text-yellow-400
"

>

un meilleur demain

</span>


</h1>






{/* Description */}


<p

className="
mt-6
text-lg
text-gray-200
max-w-xl
"

>


GreenFarm produit des aliments naturels
et de qualité tout en respectant
l'environnement pour les générations futures.


</p>







{/* Boutons */}

<div

className="
mt-8
flex
flex-col
sm:flex-row
gap-5
"

>


<motion.button


whileHover={{
scale:1.05
}}


className="

flex
items-center
justify-center
gap-3

bg-yellow-400
text-black

px-8
py-4

rounded-full

font-semibold

shadow-lg

"

>


Découvrir nos produits


<ArrowRight size={20}/>


</motion.button>






<button


className="

flex
items-center
justify-center
gap-3

border
border-white

px-8
py-4

rounded-full

hover:bg-white
hover:text-black

transition


"

>


<Play size={20}/>


Voir notre vidéo


</button>



</div>





</motion.div>


</div>






{/* Bas de section */}


<div

className="
absolute
bottom-10
left-1/2
-translate-x-1/2

bg-white/20

backdrop-blur

rounded-xl

px-6
py-4

flex
gap-8

text-sm

"

>


<div>

<strong>
100%
</strong>

<br/>

Naturel

</div>



<div>

<strong>
20+
</strong>

<br/>

Années expérience

</div>




<div>

<strong>
Durable

</strong>

<br/>

Agriculture

</div>



</div>



</section>



)


}
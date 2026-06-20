"use client";


import { motion } from "framer-motion";


import {

MapPin,
Phone,
Mail

} from "lucide-react";




export default function Contact(){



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

Contact

</span>




<h2

className="
text-4xl
font-bold
mt-3
"

>


Parlons de votre projet agricole


</h2>




<p

className="
text-gray-600
mt-4
"

>


Une question ? Notre équipe est disponible
pour vous accompagner.


</p>


</motion.div>









<div

className="
grid

md:grid-cols-2

gap-10

"

>






{/* FORMULAIRE */}


<motion.form


initial={{

opacity:0,

x:-50

}}


whileInView={{

opacity:1,

x:0

}}



viewport={{

once:true

}}


className="

bg-white

p-8

rounded-3xl

shadow-lg

space-y-5

"

>



<input

type="text"

placeholder="Votre nom"

className="

w-full

border

rounded-xl

px-5

py-3

outline-none

focus:ring-2

focus:ring-green-600

"

/>




<input

type="email"

placeholder="Votre email"

className="

w-full

border

rounded-xl

px-5

py-3

outline-none

focus:ring-2

focus:ring-green-600

"

/>







<textarea

placeholder="Votre message"

rows={5}

className="

w-full

border

rounded-xl

px-5

py-3

outline-none

focus:ring-2

focus:ring-green-600

"


></textarea>








<button


className="

bg-farm-green

text-white

px-8

py-3

rounded-full

font-semibold

hover:bg-green-800

transition

"

>


Envoyer le message


</button>






</motion.form>









{/* INFORMATIONS */}



<motion.div


initial={{

opacity:0,

x:50

}}



whileInView={{

opacity:1,

x:0

}}



viewport={{

once:true

}}



className="

bg-green-700

text-white

rounded-3xl

p-8

"

>




<h3

className="
text-3xl
font-bold
mb-8
"

>


GreenFarm


</h3>







<div

className="
space-y-6

"

>



<div

className="
flex
gap-4
items-center

"

>


<MapPin

className="text-yellow-400"

/>


<p>

Dakar, Sénégal

</p>


</div>







<div

className="
flex
gap-4
items-center

"

>


<Phone

className="text-yellow-400"

/>


<p>

+221 77 000 00 00

</p>


</div>







<div

className="
flex
gap-4
items-center

"

>


<Mail

className="text-yellow-400"

/>


<p>

contact@greenfarm.com

</p>


</div>




</div>









{/* Horaire */}


<div

className="
mt-10

bg-white/10

rounded-xl

p-5

"

>


<h4

className="
font-bold
mb-2

"

>

Horaires

</h4>


<p>

Lundi - Samedi

</p>


<p>

08h00 - 18h00

</p>


</div>








</motion.div>





</div>




</div>


</section>



)

}
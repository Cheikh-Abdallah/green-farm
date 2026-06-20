"use client";


import {
Leaf
} from "lucide-react";


import {
FaFacebook,
FaInstagram,
FaTwitter
} from "react-icons/fa";


export default function Footer(){


return(


<footer

className="
bg-black
text-white
pt-16
pb-8

"

>


<div

className="
container
mx-auto
px-6

grid

md:grid-cols-4

gap-10

"

>



{/* LOGO */}


<div>


<div

className="
flex
items-center
gap-2

"

>


<Leaf

className="text-yellow-400"

/>


<h2

className="
text-2xl
font-bold

"

>

GreenFarm

</h2>


</div>





<p

className="
text-gray-400
mt-5
leading-relaxed

"

>


Une ferme moderne dédiée
à une agriculture durable
et responsable.


</p>



</div>







{/* LIENS */}


<div>


<h3

className="
font-bold
text-xl
mb-5

"

>

Navigation

</h3>


<ul

className="
space-y-3
text-gray-400

"

>


<li>
Accueil
</li>


<li>
Nos services
</li>


<li>
Produits
</li>


<li>
Contact
</li>


</ul>


</div>







{/* SERVICES */}


<div>


<h3

className="
font-bold
text-xl
mb-5

"

>

Nos activités

</h3>


<ul

className="
space-y-3
text-gray-400

"

>


<li>
Culture agricole
</li>


<li>
Élevage
</li>


<li>
Production bio
</li>


<li>
Livraison

</li>


</ul>


</div>







{/* RESEAUX */}



<div>


<h3

className="
font-bold
text-xl
mb-5

"

>

Suivez-nous

</h3>




<div className="
flex
gap-4
">


<a
href="#"
className="
bg-white/10
p-3
rounded-full
hover:bg-farm-yellow
hover:text-black
transition
"

>

<FaFacebook size={22}/>

</a>



<a
href="#"
className="
bg-white/10
p-3
rounded-full
hover:bg-farm-yellow
hover:text-black
transition
"

>

<FaInstagram size={22}/>

</a>



<a
href="#"
className="
bg-white/10
p-3
rounded-full
hover:bg-farm-yellow
hover:text-black
transition
"

>

<FaTwitter size={22}/>

</a>



</div>


</div>





</div>








<div

className="
border-t
border-white/10

mt-12

pt-6

text-center

text-gray-400

"

>


© 2026 GreenFarm.
Tous droits réservés.


</div>






</footer>


)

}
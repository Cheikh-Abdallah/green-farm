export default function Navbar(){

return (

<nav className="
w-full
bg-white
shadow-md
flex
justify-between
items-center
px-8
py-5
">


<h1 className="
text-3xl
font-bold
text-farm-green
">

GreenFarm 🌱

</h1>


<ul className="
hidden
md:flex
gap-8
font-medium
">


<li>
Accueil
</li>


<li>
La ferme
</li>


<li>
Produits
</li>


<li>
Contact
</li>


</ul>


<button
className="
bg-farm-yellow
text-farm-black
px-5
py-2
rounded-full
font-semibold
">

Nous contacter

</button>


</nav>

)

}
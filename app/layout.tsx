import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {

  title: "GreenFarm | Agriculture durable au Sénégal",

  description:
  "GreenFarm est une ferme moderne spécialisée dans la production agricole naturelle, l'élevage et les produits bio.",


  keywords:[
    "ferme agricole",
    "agriculture Sénégal",
    "produits bio",
    "élevage"
  ]

};



export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {


return (

<html lang="fr">


<body

className={`
${geistSans.variable}
${geistMono.variable}
antialiased

`}

>


{children}


</body>


</html>


);


}
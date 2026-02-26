import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray =[
    'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
    'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
    'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
    'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
    'https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6'
  ]

  useGSAP(function(){
    gsap.to(imageDivRef.current,{
      scrollTrigger:{
        trigger:imageDivRef.current,
        start:'top 17%',
        end:'top -100%',
        pin:true,
        pinSpacing:true,
        pinReparent:true,
        pinType:'transform',
        scrub:1,
        anticipatePin:1,
        invalidateOnRefresh:true,
        
        onUpdate:function(elem){
          let imageIndex;
          if(elem.progress<1){
            imageIndex = Math.floor(elem.progress * imageArray.length) 
          }
          else{
            imageIndex = imageArray.length-1
          }
          

          imageRef.current.src = imageArray[imageIndex]
          
        }
      }
    })
  })

  return (
    <div>
      <div className="section1 py-1">
        <div ref={imageDivRef} className="h-80 absolute top-30 left-115 w-60 rounded-4xl overflow-hidden">
          <img
            ref={imageRef}
            className="h-full w-full object-cover"
            src="https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6"
            alt=""
          />
        </div>
        <div className="relative">
          <div className="mt-[50vh]">
            <h1 className="text-[20vw] text-center font-[font300] uppercase leading-[18vw]">
              Soixan7e <br /> Douze
            </h1>
          </div>
          <div className="pl-[45%] mt-10">
            <p className="text-5xl">
              {" "}
              &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Notre curiosité nourrit
              notre créativité. On reste humbles et on dit non aux gros egos,
              même le vôtre. Une marque est vivante. Elle a des valeurs, une
              personnalité, une histoire. Si on oublie ça, on peut faire de bons
              chiffres à court terme, mais on la tue à long terme. C’est pour ça
              qu’on s’engage à donner de la perspective, pour bâtir des marques
              influentes.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen font-[font300] px-10 mt-20">
        <div className="w-full mb-40 p-10 px-40 flex">
          <div className="w-[33%] flex ">
            <h2 className="font-semibold text-[18px]">Expertise</h2>
          </div>
          <div className="w-[50%]">
            <h2 className="font-semibold text-[18px]">Stratégie</h2>
            <h2 className="font-semibold text-[18px]">Publicité</h2>
            <h2 className="font-semibold text-[18px]">Branding</h2>
            <h2 className="font-semibold text-[18px]">Design</h2>
            <h2 className="font-semibold text-[18px]">Contenu</h2>
          </div>
        </div>
        <div className="w-full mb-40 p-10 px-40 flex justify-between gap-5">
          <div>
            <p className="text-[18px]">
              Nos projets_ naissent dans l’humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.
            </p>
          </div>
          <div>
            <p className="text-[18px]">Notre création_ bouillonne dans un environnement où le talent a le goût d’exploser. Où on se sent libre d’être la meilleure version de soi-même.</p>
          </div>
          <div>
            <p className="text-[18px]">Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage participe à bâtir une agence dont on est fiers. </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agence;

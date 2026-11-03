import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";

export default function Home() {

   return (

       <div>

           <Menu />

           <div className="hero h-[500px]" style={{marginTop: '60px'}}>
               <div className="hero-content flex-col lg:flex-row">
                   <img
                       alt=""
                       src="mae.avif"
                       width={500}
                   />
                   <div className="divider lg:divider-horizontal" />
                   <div>
                       <h1 className="text-5xl font-bold"> Bem vindo! </h1>
                       <p className="py-6">
                           Ao bemvi. <br/> <br/>
                           
                       </p>
                   </div>
               </div>
           </div>
           <Footer />
       </div>
   );
}

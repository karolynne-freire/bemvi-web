import Banner from "../../../shared/components/Banner";
import { ComoFunciona } from "../../../shared/components/ComoFunciona";
import { DestaquesComunidade } from "../../../shared/components/DestaquesComunidade";
import Footer from "../../../shared/components/Footer";
import Menu from "../../../shared/components/Menu";
import TestimonialCard from "../../../shared/components/TestimonialCard";


export default function Home() {

   return (

       <div>

           <Menu />
           <Banner/>
           <div>
           <section className="mx-auto max-w-6xl px-4 py-12">
<div className="text-center mb-8">
  <h2 className="text-2xl font-bold text-gray-900">Especialistas prontos para acolher</h2>
  <p className="text-sm text-gray-500">Conecte-se com quem tem experiência em desenvolvimento atípico</p>
</div>

            <div className="grid gap-8 md:grid-cols-2">

                <TestimonialCard
                    name="Ana Paula"
                    role="Mãe atípica"
                    rating={5}
                    comment="Finalmente encontrei profissionais que acolhem minha família e entendem nossas necessidades."
                />

                <TestimonialCard
                    name="Juliana Santos"
                    role="Mãe de criança autista"
                    rating={5}
                    comment="A experiência de outras mães me ajudou muito a encontrar uma profissional de confiança."
                />

            </div>
        </section>
</div>
           <ComoFunciona/>
           <DestaquesComunidade/>

    
           
           <Footer />
       </div>
   );
}

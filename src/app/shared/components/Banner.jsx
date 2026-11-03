export default function Banner() {
    return (
        <section className="
            relative isolate
            w-screen max-w-none
            left-1/2 -translate-x-1/2
            overflow-hidden
            bg-base-200
            border-y border-base-300
        ">

            {/* Elementos decorativos */}
            <div className="
                absolute -top-40 -right-20
                w-[550px] h-[550px]
                rounded-full
                bg-primary/10 blur-3xl
                -z-10
            "/>

            <div className="
                absolute -bottom-40 left-0
                w-[450px] h-[450px]
                rounded-full
                bg-secondary/10 blur-3xl
                -z-10
            "/>

            {/* Conteúdo */}
            <div className="
                mx-auto max-w-7xl
                min-h-[560px]
                px-6 sm:px-10 lg:px-12
                py-16 lg:py-20
                grid grid-cols-1
                lg:grid-cols-2
                items-center
                gap-12 lg:gap-16
            ">

                {/* Lado esquerdo */}
                <div className="relative z-10 max-w-2xl">

                    <span className="
                        inline-flex items-center gap-2
                        rounded-full
                        bg-primary/10
                        px-4 py-2
                        text-sm font-semibold
                        text-primary
                    ">
                        <span>♡</span>
                        Um espaço de acolhimento e conexão
                    </span>

                    <h1 className="
                        mt-7
                        text-4xl sm:text-5xl
                        lg:text-6xl
                        font-extrabold
                        leading-[1.12]
                        tracking-tight
                        text-base-content
                    ">
                        Sua jornada merece
                        <span className="
                            block text-primary
                            mt-2
                        ">
                            acolhimento e apoio.
                        </span>
                    </h1>

                    <p className="
                        mt-6
                        max-w-xl
                        text-base sm:text-lg
                        leading-relaxed
                        text-base-content/70
                    ">
                        Encontre profissionais especializados,
                        compartilhe experiências e descubra
                        uma comunidade de mães que entendem
                        sua caminhada.
                    </p>

                    {/* Busca */}
                    <div className="
                        mt-9
                        rounded-2xl
                        bg-base-100
                        border border-base-300
                        shadow-lg
                        p-3
                        max-w-xl
                    ">

                        <label className="
                            block px-2 pb-2
                            text-sm font-semibold
                            text-base-content
                        ">
                            Encontre o profissional ideal
                        </label>

                        <div className="
                            flex flex-col
                            sm:flex-row
                            gap-2
                        ">

                            <select className="
                                select select-bordered
                                flex-1 w-full
                                bg-base-100
                            ">
                                <option value="">
                                    Todas as especialidades
                                </option>
                                <option>Psicologia</option>
                                <option>Fonoaudiologia</option>
                                <option>Terapia Ocupacional</option>
                                <option>Neurologia</option>
                                <option>Fisioterapia</option>
                            </select>

                            <a
                                href="/profissionais"
                                className="
                                    btn btn-primary
                                    px-7
                                "
                            >
                                Buscar profissionais →
                            </a>

                        </div>
                    </div>

                    {/* Atalhos */}
                    <div className="
                        mt-7 flex flex-wrap
                        items-center gap-x-6 gap-y-3
                        text-sm text-base-content/60
                    ">
                        <span className="flex items-center gap-2">
                            <span className="text-primary">✓</span>
                            Profissionais
                        </span>

                        <span className="flex items-center gap-2">
                            <span className="text-primary">✓</span>
                            Avaliações reais
                        </span>

                        <span className="flex items-center gap-2">
                            <span className="text-primary">✓</span>
                            Rede de apoio
                        </span>
                    </div>

                </div>

                {/* Lado direito: composição visual */}
                <div className="
                    relative mx-auto
                    w-full max-w-lg
                    min-h-[400px]
                    flex items-center justify-center
                ">

                    {/* Círculo principal */}
                    <div className="
                        absolute
                        w-[310px] h-[310px]
                        sm:w-[390px] sm:h-[390px]
                        rounded-full
                        border border-primary/20
                        bg-primary/5
                    "/>

                    <div className="
                        absolute
                        w-[250px] h-[250px]
                        sm:w-[320px] sm:h-[320px]
                        rounded-full
                        border border-secondary/30
                    "/>

                    {/* Elemento central */}
                    <div className="
                        relative z-10
                        w-64 sm:w-80
                        rounded-[32px]
                        bg-base-100
                        border border-base-300
                        p-7 sm:p-8
                        shadow-2xl
                    ">

                        <div className="
                            flex items-center
                            justify-between
                        ">
                            <div className="
                                flex h-14 w-14
                                items-center justify-center
                                rounded-2xl
                                bg-primary/10
                                text-primary
                            ">
                                <svg
                                    viewBox="0 0 24 24"
                                    width="32"
                                    height="32"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>
                                </svg>
                            </div>

                            <span className="
                                badge badge-success badge-outline
                            ">
                                Acolhimento
                            </span>
                        </div>

                        <h2 className="
                            mt-7 text-2xl
                            font-bold text-base-content
                        ">
                            Você pertence a este lugar.
                        </h2>

                        <p className="
                            mt-3 text-sm
                            leading-relaxed
                            text-base-content/60
                        ">
                            Uma comunidade onde histórias
                            são compartilhadas e famílias
                            encontram apoio.
                        </p>

                        <div className="divider"/>

                        <div className="space-y-4">

                            {[
                                ["stethoscope", "Profissionais", "Encontre especialistas"],
                                ["heart-handshake", "Acolhimento", "Conecte-se com famílias"],
                                ["messages-square", "Experiências", "Compartilhe histórias"]
                            ].map(([icon, title, description]) => (
                                <div
                                    key={title}
                                    className="flex items-center gap-3"
                                >
                                    <div className="
                                        h-11 w-11
                                        rounded-xl
                                        bg-secondary/10
                                        flex items-center
                                        justify-center
                                        text-secondary
                                    ">
                                        {icon === "stethoscope" ? "✚" :
                                         icon === "heart-handshake" ? "♡" : "✉"}
                                    </div>

                                    <div>
                                        <p className="
                                            font-semibold
                                            text-base-content
                                        ">
                                            {title}
                                        </p>

                                        <p className="
                                            text-xs
                                            text-base-content/60
                                        ">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Card flutuante superior */}
                    <div className="
                        absolute top-4 right-0
                        sm:-right-3
                        z-20
                        rounded-2xl
                        border border-base-300
                        bg-base-100
                        shadow-xl
                        p-4
                    ">
                        <div className="flex items-center gap-3">
                            <div className="
                                flex h-10 w-10
                                items-center justify-center
                                rounded-full
                                bg-primary/15
                                text-primary
                                text-xl
                            ">
                                ♡
                            </div>

                            <div>
                                <p className="
                                    text-sm font-bold
                                    text-base-content
                                ">
                                    Você não está sozinha
                                </p>
                                <p className="
                                    text-xs text-base-content/60
                                ">
                                    Estamos juntas!
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card flutuante inferior */}
                    <div className="
                        absolute bottom-2 left-0
                        sm:-left-5
                        z-20
                        rounded-2xl
                        border border-base-300
                        bg-base-100
                        shadow-xl
                        p-4
                    ">
                        <div className="flex items-center gap-3">
                            <span className="text-amber-400 text-xl">
                                ★
                            </span>

                            <div>
                                <p className="
                                    text-sm font-bold
                                    text-base-content
                                ">
                                    Sua experiência importa
                                </p>
                                <p className="
                                    text-xs text-base-content/60
                                ">
                                    Compartilhe e acolha.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </section>
    );
}
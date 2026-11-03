
export default function TestimonialCard({
    name,
    specialty,
    registration,
    city,
    rating = 0,
    reviews = 0,
    experience,
    attendance,
    verified = false
}) {
    const initials = name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0])
        .join("")
        .toUpperCase();

    return (
        
        <article className="
            group relative
            overflow-hidden
            rounded-2xl
            border border-base-300
            bg-base-100
            p-5
            shadow-sm
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-lg
            hover:border-primary/40
        ">

            {/* Detalhe superior */}
            <div className="
                absolute top-0 left-0
                h-1 w-full
                bg-primary
            "/>

            {/* Verificação e favorito */}
            <div className="flex justify-between items-center mb-5">

                {verified ? (
                    <span className="
                        badge badge-success badge-outline gap-1
                    ">
                        <span>✓</span> Verificado
                    </span>
                ) : (
                    <span className="badge badge-ghost">
                        Perfil cadastrado
                    </span>
                )}

                <button
                    type="button"
                    aria-label="Adicionar aos favoritos"
                    className="btn btn-ghost btn-circle btn-sm"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>
                    </svg>
                </button>
            </div>

            {/* Identificação */}
            <div className="flex items-center gap-3">

                <div className="
                    flex h-16 w-16 shrink-0
                    items-center justify-center
                    rounded-2xl
                    bg-primary/15
                    text-primary
                    text-xl font-bold
                ">
                    {initials}
                </div>

                <div className="min-w-0">
                    <h3 className="
                        font-bold text-base-content
                        text-lg leading-tight
                    ">
                        {name}
                    </h3>

                    <p className="
                        mt-1 text-sm text-primary
                        font-medium
                    ">
                        {specialty}
                    </p>

                    <div className="
                        mt-2 flex items-center gap-1
                        text-sm
                    ">
                        <span className="text-amber-400">★</span>
                        <strong className="text-base-content">
                            {Number(rating).toFixed(1)}
                        </strong>
                        <span className="text-base-content/50">
                            ({reviews} avaliações)
                        </span>
                    </div>
                </div>
            </div>

            <div className="divider my-3"/>

            {/* Informações profissionais */}
            <div className="space-y-3">

                <div className="flex items-center gap-3 text-sm">
                    <span className="text-primary">🎓</span>
                    <div>
                        <p className="text-base-content/50 text-xs">
                            Registro profissional
                        </p>
                        <p className="text-base-content font-medium">
                            {registration || "Não informado"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    <span className="text-primary">📍</span>
                    <div>
                        <p className="text-base-content/50 text-xs">
                            Localização
                        </p>
                        <p className="text-base-content font-medium">
                            {city}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    <span className="text-primary">💜</span>
                    <div>
                        <p className="text-base-content/50 text-xs">
                            Área de atuação
                        </p>
                        <p className="text-base-content font-medium">
                            {experience}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                    <span className="text-primary">💻</span>
                    <div>
                        <p className="text-base-content/50 text-xs">
                            Modalidade
                        </p>
                        <p className="text-base-content font-medium">
                            {attendance}
                        </p>
                    </div>
                </div>

            </div>

            {/* Ação */}
            <div className="mt-6">
                <button
                    type="button"
                    className="btn btn-primary w-full"
                >
                    Ver perfil completo
                </button>
            </div>

        </article>
    );
}


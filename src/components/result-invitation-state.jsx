import penguimImage from './../assets/penguim.jpg'

export function ResultInvitationState({ data }) {
    function formatDate(date) {
        const [year, month, day] = date.split('-').map(Number)

        return new Date(year, month - 1, day).toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }

    return (
        <div className="w-[90%] flex flex-col justify-center items-center gap-4 p-4 rounded-md bg-red-800">
            <img src={ penguimImage } alt="Result invitation image" className="w-40" />
            <div>
                <h1 className="font-semibold">TÔ CONTIGO GATINHA 🖤</h1>
                <span className="text-xs">Fica pronta que eu vou te buscar</span>
            </div>
            <div className="w-[90%] flex flex-col gap-1">
                <span>📅 { formatDate(data.date) }</span>
                <span>⏰ { data.time }</span>
                <span>✅ { data.event }</span>
            </div>
        </div>
    )
}
